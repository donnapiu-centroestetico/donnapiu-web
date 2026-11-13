import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/*.jpg', { eager: true });
export const foto = (nome: string) => {
  const f = files[`../assets/foto/${nome}.jpg`];
  if (!f) throw new Error(`Foto mancante: ${nome}`);
  return f.default;
};
