export async function urlToBlob(url: string): Promise<Blob> {
  const response = await fetch(url);
  return response.blob();
}

export async function urlToFile(
  url: string,
  filename: string = "image.png"
): Promise<File> {
  const blob = await urlToBlob(url);
  return new File([blob], filename, { type: blob.type || "image/png" });
}

export function downloadImage(url: string, filename: string = "image.png") {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.target = "_blank";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
