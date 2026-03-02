import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

interface LoadingOverlayProps {
  open: boolean;
}

export default function LoadingOverlay({ open }: LoadingOverlayProps) {
  return (
    <Backdrop
      open={open}
      sx={{
        color: "#fff",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        flexDirection: "column",
        gap: 2,
      }}
    >
      <CircularProgress color="inherit" size={48} />
      <Box sx={{ textAlign: "center" }}>
        <Typography variant="h6">Creating your image...</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
          This may take a few seconds
        </Typography>
      </Box>
    </Backdrop>
  );
}
