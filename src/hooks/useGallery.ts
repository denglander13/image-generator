import { useState, useCallback } from "react";
import type { GeneratedImage } from "../types";

export interface GalleryState {
  promptId: string;
  who: string;
  where_location: string;
  what_doing: string;
  images: GeneratedImage[];
}

export function useGallery() {
  const [gallery, setGallery] = useState<GalleryState | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const startGallery = useCallback(
    (
      promptId: string,
      who: string,
      where_location: string,
      what_doing: string,
      firstImage: GeneratedImage
    ) => {
      setGallery({
        promptId,
        who,
        where_location,
        what_doing,
        images: [firstImage],
      });
      setSelectedIndex(0);
    },
    []
  );

  const addImage = useCallback((image: GeneratedImage) => {
    setGallery((prev) => {
      if (!prev) return prev;
      return { ...prev, images: [...prev.images, image] };
    });
  }, []);

  const findImageIndexByStyle = useCallback(
    (style: string): number => {
      if (!gallery) return -1;
      return gallery.images.findIndex((img) => img.style === style);
    },
    [gallery]
  );

  const closeGallery = useCallback(() => {
    setGallery(null);
    setSelectedIndex(0);
  }, []);

  return {
    gallery,
    selectedIndex,
    setSelectedIndex,
    startGallery,
    addImage,
    findImageIndexByStyle,
    closeGallery,
  };
}
