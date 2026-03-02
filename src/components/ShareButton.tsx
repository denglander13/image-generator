import IconButton from "@mui/material/IconButton";
import ShareIcon from "@mui/icons-material/Share";
import { useShare } from "../hooks/useShare";

interface ShareButtonProps {
  imageUrl: string;
  title?: string;
}

export default function ShareButton({ imageUrl, title }: ShareButtonProps) {
  const { share } = useShare();

  return (
    <IconButton
      onClick={() => share(imageUrl, title)}
      color="primary"
      size="large"
    >
      <ShareIcon />
    </IconButton>
  );
}
