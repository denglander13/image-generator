import { useCallback } from "react";
import { urlToFile, downloadImage } from "../utils/imageHelpers";

export function useShare() {
  const share = useCallback(async (imageUrl: string, title?: string) => {
    try {
      const file = await urlToFile(imageUrl, "image.png");
      const shareData: ShareData = {
        title: title ?? "Check out this image!",
        files: [file],
      };

      if (navigator.canShare?.(shareData)) {
        await navigator.share(shareData);
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return; // User cancelled share
      }
    }

    // Fallback: download the image
    downloadImage(imageUrl);
  }, []);

  return { share };
}
