export async function downloadImageFile(src: string, filename: string): Promise<void> {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`No se pudo descargar ${filename}`);
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}
