import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface AppHeaderProps {
  showBack?: boolean;
  onBack?: () => void;
}

export default function AppHeader({ showBack, onBack }: AppHeaderProps) {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "primary.main" }}>
      <Toolbar>
        {showBack && (
          <IconButton
            edge="start"
            color="inherit"
            onClick={onBack}
            sx={{ mr: 1 }}
          >
            <ArrowBackIcon />
          </IconButton>
        )}
        <Typography variant="h6" component="h1" sx={{ fontWeight: 500 }}>
          Image Generator
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
