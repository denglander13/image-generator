import { useCallback } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import AppHeader from "./components/AppHeader";
import PromptForm from "./components/PromptForm";
import ImageGallery from "./components/ImageGallery";
import LoadingOverlay from "./components/LoadingOverlay";
import { useImageGeneration } from "./hooks/useImageGeneration";
import { useGallery } from "./hooks/useGallery";
import type { StyleName } from "./types";

export default function App() {
  const { generate, isLoading, error, clearError } = useImageGeneration();
  const {
    gallery,
    selectedIndex,
    setSelectedIndex,
    startGallery,
    addImage,
    findImageIndexByStyle,
    closeGallery,
  } = useGallery();

  const handleGenerate = useCallback(
    async (who: string, where: string, whatDoing: string, style: StyleName) => {
      const result = await generate({
        who,
        where_location: where,
        what_doing: whatDoing,
        style,
      });

      if (result) {
        startGallery(result.prompt_id, who, where, whatDoing, result.image);
      }
    },
    [generate, startGallery]
  );

  const handleStyleSwap = useCallback(
    async (style: StyleName) => {
      if (!gallery) return;

      // If we already have this style, just scroll to it
      const existingIndex = findImageIndexByStyle(style);
      if (existingIndex >= 0) {
        setSelectedIndex(existingIndex);
        return;
      }

      // Generate with new style using existing prompt_id
      const result = await generate({
        who: gallery.who,
        where_location: gallery.where_location,
        what_doing: gallery.what_doing,
        style,
        prompt_id: gallery.promptId,
      });

      if (result) {
        addImage(result.image);
      }
    },
    [gallery, generate, findImageIndexByStyle, setSelectedIndex, addImage]
  );

  const showGallery = gallery !== null;

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "background.default" }}>
      <AppHeader showBack={showGallery} onBack={closeGallery} />

      <Container maxWidth="sm" sx={{ py: 3, px: 2 }}>
        {showGallery ? (
          <ImageGallery
            images={gallery.images}
            selectedIndex={selectedIndex}
            onSelectIndex={setSelectedIndex}
            onStyleSwap={handleStyleSwap}
            isLoading={isLoading}
          />
        ) : (
          <PromptForm onGenerate={handleGenerate} isLoading={isLoading} />
        )}
      </Container>

      <LoadingOverlay open={isLoading} />

      <Snackbar
        open={error !== null}
        autoHideDuration={10000}
        onClose={clearError}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={clearError}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
