export interface Prompt {
  id: string;
  who: string;
  where_location: string;
  what_doing: string;
  created_at: string;
}

export interface GeneratedImage {
  id: string;
  prompt_id: string;
  style: string;
  storage_path: string;
  public_url: string;
  created_at: string;
}

export interface GenerateRequest {
  who: string;
  where_location: string;
  what_doing: string;
  style: string;
  prompt_id?: string;
}

export interface GenerateResponse {
  prompt_id: string;
  image: GeneratedImage;
}

export type StyleName =
  | "Freestyle"
  | "3d cartoon"
  | "Video game (80s style)"
  | "Cinematic"
  | "Sketch"
  | "Anime"
  | "Sticker Art"
  | "Claymation"
  | "Crochet"
  | "Water color"
  | "Construction paper"
  | "Vector art"
  | "Patches"
  | "Ukiyo-e"
  | "Stained glass"
  | "Colorful"
  | "Children's book"
  | "Minimalism";
