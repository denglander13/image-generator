import type { StyleName } from "./types";

export const STYLES: StyleName[] = [
  "Freestyle",
  "3d cartoon",
  "Video game (80s style)",
  "Cinematic",
  "Sketch",
  "Anime",
  "Sticker Art",
  "Claymation",
  "Crochet",
  "Water color",
  "Construction paper",
  "Vector art",
  "Patches",
  "Ukiyo-e",
  "Stained glass",
  "Colorful",
  "Children's book",
  "Minimalism",
];

export const STYLE_DIRECTIVES: Record<StyleName, string> = {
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
