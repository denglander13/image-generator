import { useCallback, useEffect } from "react";
import Box from "@mui/material/Box";
import useEmblaCarousel from "embla-carousel-react";
import ImageCard from "./ImageCard";
import StyleSwapBar from "./StyleSwapBar";
import type { GeneratedImage, StyleName } from "../types";

interface ImageGalleryProps {
  images: GeneratedImage[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onStyleSwap: (style: StyleName) => void;
  isLoading: boolean;
}

export default function ImageGallery({
  images,
  selectedIndex,
  onSelectIndex,
  onStyleSwap,
  isLoading,
}: ImageGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "center",
    containScroll: "trimSnaps",
  });

  // Sync carousel selection with state
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    onSelectIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, onSelectIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Scroll to new images when added
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(images.length - 1);
  }, [emblaApi, images.length]);

  const currentStyle = images[selectedIndex]?.style ?? "";
  const generatedStyles = images.map((img) => img.style);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* Carousel */}
      <Box ref={emblaRef} sx={{ overflow: "hidden" }}>
        <Box sx={{ display: "flex" }}>
          {images.map((image) => (
            <ImageCard
              key={image.id}
              imageUrl={image.public_url}
              style={image.style}
            />
          ))}
        </Box>
      </Box>

      {/* Dot indicators */}
      {images.length > 1 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 0.75,
          }}
        >
          {images.map((_, idx) => (
            <Box
              key={idx}
              sx={{
                width: idx === selectedIndex ? 24 : 8,
                height: 8,
                borderRadius: 4,
                bgcolor:
                  idx === selectedIndex ? "primary.main" : "action.disabled",
                transition: "all 0.2s ease",
              }}
            />
          ))}
        </Box>
      )}

      {/* Style swap bar */}
      <StyleSwapBar
        currentStyle={currentStyle}
        generatedStyles={generatedStyles}
        onSwap={onStyleSwap}
        disabled={isLoading}
      />
    </Box>
  );
}
