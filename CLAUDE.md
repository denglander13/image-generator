# Image Generator

A mobile-optimized web app that replaces Google Pixel Studio for fun image generation. Users specify a person/character, location, and activity, pick an art style, and generate images via the Google Gemini API.

## Tech Stack

- **Frontend**: React 19 + Vite + TypeScript
- **UI**: MUI (Material UI) with Material You theme
- **Backend**: Supabase Edge Function (API proxy for Gemini)
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage (generated images)
- **Image Generation**: Google Gemini API (`gemini-3.1-flash-image-preview`) via `@google/genai` SDK
- **Carousel**: Embla Carousel (`embla-carousel-react`)

## Commands

```bash
npm run dev          # Start Vite dev server (port 5173)
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Supabase Edge Functions

```bash
npx supabase functions serve    # Local dev
npx supabase functions deploy generate-image --no-verify-jwt   # Deploy
npx supabase secrets set GEMINI_API_KEY=<key>                  # Set API key
```

## Architecture

Single-page app with two views:
1. **Form view**: Three text inputs (Who, Where, What doing) + style picker + generate button
2. **Gallery view**: Swipeable Embla Carousel of generated images + share button + style swap bar

The Edge Function (`supabase/functions/generate-image/`) handles the full pipeline: prompt assembly, Gemini API call, image storage, and metadata persistence. The frontend never touches the Gemini API key.

## Environment Variables

Frontend (`.env.local`):
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key

Edge Function (Supabase secrets):
- `GEMINI_API_KEY` - Google AI API key (billing-enabled)
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` - auto-injected by Supabase

## Database

- `prompts` table: stores the three input fields (who, where_location, what_doing)
- `generated_images` table: stores style, storage_path, public_url, linked to prompt via prompt_id
- `generated-images` storage bucket (public): PNG files at `{prompt_id}/{style-slug}_{timestamp}.png`

## Conventions

- Components in `src/components/`, hooks in `src/hooks/`, utilities in `src/utils/`
- TypeScript strict mode
- MUI components for all UI elements
- No authentication (personal/family app)
- Edge Function deployed with JWT verification disabled
