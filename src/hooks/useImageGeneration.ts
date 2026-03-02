import { useState, useCallback } from "react";
import { supabase } from "../supabaseClient";
import type { GenerateRequest, GenerateResponse } from "../types";

export function useImageGeneration() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (request: GenerateRequest): Promise<GenerateResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const { data, error: fnError } = await supabase.functions.invoke(
          "generate-image",
          { body: request }
        );

        if (fnError) {
          // Try to extract our friendly message from the response body
          let message = "Failed to generate image";
          try {
            const body = await (fnError as any).context?.json();
            message = body?.error || fnError.message || message;
          } catch {
            message = fnError.message || message;
          }
          throw new Error(message);
        }

        if (data?.error) {
          throw new Error(data.error);
        }

        return data as GenerateResponse;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setError(message);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const clearError = useCallback(() => setError(null), []);

  return { generate, isLoading, error, clearError };
}
