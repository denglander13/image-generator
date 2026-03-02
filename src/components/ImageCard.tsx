import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ShareButton from "./ShareButton";

interface ImageCardProps {
  imageUrl: string;
  style: string;
}

export default function ImageCard({ imageUrl, style }: ImageCardProps) {
  return (
    <Box
      sx={{
        flex: "0 0 100%",
        minWidth: 0,
        px: 1,
      }}
    >
      <Box
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          bgcolor: "grey.100",
          position: "relative",
        }}
      >
        <Box
          component="img"
          src={imageUrl}
          alt={`Generated image in ${style} style`}
          sx={{
            width: "100%",
            display: "block",
            aspectRatio: "1 / 1",
            objectFit: "cover",
          }}
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: 1,
          px: 0.5,
        }}
      >
        <Chip label={style} size="small" variant="outlined" color="primary" />
        <ShareButton imageUrl={imageUrl} title={`Image in ${style} style`} />
      </Box>
    </Box>
  );
}
