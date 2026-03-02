import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import StylePicker from "./StylePicker";
import type { StyleName } from "../types";

interface PromptFormProps {
  onGenerate: (
    who: string,
    where: string,
    whatDoing: string,
    style: StyleName
  ) => void;
  isLoading: boolean;
}

export default function PromptForm({ onGenerate, isLoading }: PromptFormProps) {
  const [who, setWho] = useState("");
  const [where, setWhere] = useState("");
  const [whatDoing, setWhatDoing] = useState("");
  const [style, setStyle] = useState<StyleName>("3d cartoon");

  const canSubmit =
    who.trim() !== "" &&
    where.trim() !== "" &&
    whatDoing.trim() !== "" &&
    !isLoading;

  const handleSubmit = () => {
    if (canSubmit) {
      onGenerate(who.trim(), where.trim(), whatDoing.trim(), style);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <TextField
        label="Who"
        placeholder="e.g. a dinosaur, Mario, a penguin"
        value={who}
        onChange={(e) => setWho(e.target.value)}
        slotProps={{ htmlInput: { enterKeyHint: "next" } }}
      />
      <TextField
        label="Where"
        placeholder="e.g. on the moon, in a castle, at the beach"
        value={where}
        onChange={(e) => setWhere(e.target.value)}
        slotProps={{ htmlInput: { enterKeyHint: "next" } }}
      />
      <TextField
        label="Doing what"
        placeholder="e.g. eating pizza, skateboarding, dancing"
        value={whatDoing}
        onChange={(e) => setWhatDoing(e.target.value)}
        slotProps={{ htmlInput: { enterKeyHint: "done" } }}
      />
      <StylePicker selected={style} onSelect={setStyle} />
      <Button
        variant="contained"
        size="large"
        startIcon={<AutoAwesomeIcon />}
        onClick={handleSubmit}
        disabled={!canSubmit}
        sx={{
          py: 1.5,
          fontSize: "1rem",
          fontWeight: 600,
        }}
      >
        {isLoading ? "Generating..." : "Generate Image"}
      </Button>
    </Box>
  );
}
