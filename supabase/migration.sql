-- Run this in the Supabase SQL Editor for your new project

-- Create prompts table
CREATE TABLE public.prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  who text NOT NULL,
  where_location text NOT NULL,
  what_doing text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create generated_images table
CREATE TABLE public.generated_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt_id uuid NOT NULL REFERENCES public.prompts(id) ON DELETE CASCADE,
  style text NOT NULL,
  storage_path text NOT NULL,
  public_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Index for gallery queries (all images for a prompt)
CREATE INDEX idx_generated_images_prompt_id ON public.generated_images(prompt_id);

-- Enable RLS with permissive policies (personal app, no auth)
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generated_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on prompts" ON public.prompts
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all on generated_images" ON public.generated_images
  FOR ALL USING (true) WITH CHECK (true);
