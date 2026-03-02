import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import { STYLES } from "../constants";
import type { StyleName } from "../types";

interface StyleSwapBarProps {
  currentStyle: string;
  generatedStyles: string[];
  onSwap: (style: StyleName) => void;
  disabled?: boolean;
}

export default function StyleSwapBar({
  currentStyle,
  generatedStyles,
  onSwap,
  disabled,
}: StyleSwapBarProps) {
  return (
    <Box sx={{ px: 2 }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
        Try another style
      </Typography>
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 1,
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {STYLES.map((style) => {
          const isGenerated = generatedStyles.includes(style);
          const isCurrent = style === currentStyle;

          return (
            <Chip
              key={style}
              label={style}
              icon={isGenerated ? <CheckIcon fontSize="small" /> : undefined}
              variant={isCurrent ? "filled" : "outlined"}
              color={isCurrent ? "primary" : isGenerated ? "secondary" : "default"}
              onClick={() => onSwap(style)}
              disabled={disabled && !isGenerated}
              sx={{ flexShrink: 0, fontSize: "0.813rem" }}
            />
          );
        })}
      </Box>
    </Box>
  );
}
