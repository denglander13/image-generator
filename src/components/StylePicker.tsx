import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { STYLES } from "../constants";
import type { StyleName } from "../types";

interface StylePickerProps {
  selected: StyleName;
  onSelect: (style: StyleName) => void;
}

export default function StylePicker({ selected, onSelect }: StylePickerProps) {
  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
        Style
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        {STYLES.map((style) => (
          <Chip
            key={style}
            label={style}
            variant={selected === style ? "filled" : "outlined"}
            color={selected === style ? "primary" : "default"}
            onClick={() => onSelect(style)}
            sx={{ fontSize: "0.813rem" }}
          />
        ))}
      </Box>
    </Box>
  );
}
