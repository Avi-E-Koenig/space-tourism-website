// data.json gives image paths relative to the project root ("./assets/…").
// Vite only fingerprints and copies files it can see imported, so glob every
// content image and map the data paths to their built URLs.
const urls = import.meta.glob<string>('../assets/{destination,crew,technology}/image-*', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function assetUrl(dataPath: string): string {
  const url = urls[dataPath.replace(/^\.\//, '../')];
  if (!url) throw new Error(`No built image for ${dataPath}`);
  return url;
}
