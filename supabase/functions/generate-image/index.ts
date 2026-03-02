import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import { decode } from "base64-arraybuffer";

const STYLE_DIRECTIVES: Record<string, string> = {
  Freestyle: "Use any artistic style that best fits the scene.",
  "3d cartoon":
    "Render in a 3D cartoon style similar to Pixar or DreamWorks animation, with smooth rounded shapes and vibrant colors.",
  "Video game (80s style)":
    "Render in a retro 80s pixel art video game style with limited color palette and blocky pixels.",
  Cinematic:
    "Render in a cinematic photorealistic style with dramatic lighting, depth of field, and film grain.",
  Sketch:
    "Render as a hand-drawn pencil sketch with visible pencil strokes and cross-hatching on white paper.",
  Anime:
    "Render in Japanese anime style with large expressive eyes, bold outlines, and cel-shaded coloring.",
  "Sticker Art":
    "Render as a die-cut sticker design with bold outlines, flat colors, and a white border.",
  Claymation:
    "Render in a stop-motion claymation style with visible clay textures and fingerprint impressions.",
  Crochet:
    "Render as if the entire scene is made of crocheted yarn with visible stitches and soft textures.",
  "Water color":
    "Render as a watercolor painting with soft edges, color bleeding, and visible paper texture.",
  "Construction paper":
    "Render as a construction paper cutout collage with layered colored paper and visible edges.",
  "Vector art":
    "Render as clean vector art with flat colors, sharp edges, and geometric shapes.",
  Patches:
    "Render as embroidered patches with visible thread stitching, fabric texture, and bold outlines.",
  "Ukiyo-e":
    "Render in traditional Japanese ukiyo-e woodblock print style with flat areas of color and bold outlines.",
  "Stained glass":
    "Render as a stained glass window with bold black leading lines and translucent colored glass segments.",
  Colorful:
    "Render in an extremely colorful and vibrant pop art style with bold saturated colors.",
  "Children's book":
    "Render in a warm, friendly children's book illustration style with soft colors and whimsical details.",
  Minimalism:
    "Render in a minimalist style with clean lines, limited color palette, and maximum negative space.",
};

function buildPrompt(
  who: string,
  where: string,
  whatDoing: string,
  style: string
): string {
  const styleDirective =
    STYLE_DIRECTIVES[style] ??
    "Use any artistic style that best fits the scene.";

  return [
    `Create an image of ${who} ${whatDoing} in ${where}.`,
    styleDirective,
    "The image should be vibrant, well-composed, and visually appealing.",
    "Do not include any text or watermarks in the image.",
  ].join(" ");
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { who, where_location, what_doing, style, prompt_id } =
      await req.json();

    if (!who || !where_location || !what_doing || !style) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Build prompt
    const prompt = buildPrompt(who, where_location, what_doing, style);

    // Call Gemini API
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiApiKey) {
      throw new Error("GEMINI_API_KEY not configured");
    }

    const ai = new GoogleGenAI({ apiKey: geminiApiKey });

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: prompt,
        config: {
          responseModalities: ["TEXT", "IMAGE"],
        },
      });
    } catch (apiErr: unknown) {
      const errMsg = apiErr instanceof Error ? apiErr.message : String(apiErr);
      console.error("Gemini API error:", errMsg);

      if (errMsg.includes("429") || errMsg.includes("quota") || errMsg.includes("RESOURCE_EXHAUSTED")) {
        throw new Error("Too many requests — please wait a minute and try again.");
      }
      if (errMsg.includes("403") || errMsg.includes("PERMISSION_DENIED")) {
        throw new Error("The API key doesn't have access to this model. Check your Google AI billing settings.");
      }
      throw new Error("Something went wrong generating your image. Please try again.");
    }

    // Extract image from response
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts || parts.length === 0) {
      console.error("Gemini response:", JSON.stringify(response.candidates?.[0] ?? response));
      throw new Error("This prompt was blocked by the content filter. Try describing a similar original character instead of a copyrighted one.");
    }

    const imagePart = parts.find(
      (p: { inlineData?: { mimeType: string; data: string } }) => p.inlineData
    );
    if (!imagePart?.inlineData) {
      throw new Error(
        "This prompt was blocked by the content filter. Try describing a similar original character instead of a copyrighted one."
      );
    }

    const base64Data = imagePart.inlineData.data;
    const mimeType = imagePart.inlineData.mimeType || "image/png";

    // Initialize Supabase admin client
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Create prompt record if needed
    let finalPromptId = prompt_id;
    if (!finalPromptId) {
      const { data: promptData, error: promptError } = await supabase
        .from("prompts")
        .insert({ who, where_location, what_doing })
        .select("id")
        .single();

      if (promptError) {
        throw new Error(`Failed to create prompt: ${promptError.message}`);
      }
      finalPromptId = promptData.id;
    }

    // Upload image to storage
    const slug = style.toLowerCase().replace(/[\s()]/g, "-");
    const ext = mimeType.includes("png") ? "png" : "jpg";
    const storagePath = `${finalPromptId}/${slug}_${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("generated-images")
      .upload(storagePath, decode(base64Data), {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Failed to upload image: ${uploadError.message}`);
    }

    // Get signed URL (works with private buckets, valid for 1 hour)
    const { data: signedUrlData, error: signedUrlError } = await supabase.storage
      .from("generated-images")
      .createSignedUrl(storagePath, 3600);

    if (signedUrlError || !signedUrlData?.signedUrl) {
      throw new Error(`Failed to create signed URL: ${signedUrlError?.message}`);
    }

    // Insert image metadata
    const { data: imageRecord, error: imageError } = await supabase
      .from("generated_images")
      .insert({
        prompt_id: finalPromptId,
        style,
        storage_path: storagePath,
        public_url: signedUrlData.signedUrl,
      })
      .select()
      .single();

    if (imageError) {
      throw new Error(`Failed to save image record: ${imageError.message}`);
    }

    return new Response(
      JSON.stringify({
        prompt_id: finalPromptId,
        image: imageRecord,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred";
    console.error("generate-image error:", message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
