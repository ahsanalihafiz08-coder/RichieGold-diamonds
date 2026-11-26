const GALLERY_MODULES = import.meta.glob('../assets/gallery/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const CORE_IMAGE_MODULES = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const ASSET_BY_FILENAME = new Map<string, string>();

for (const [modulePath, bundledUrl] of Object.entries({
  ...CORE_IMAGE_MODULES,
  ...GALLERY_MODULES,
})) {
  const filename = modulePath.split('/').pop();
  if (filename && bundledUrl) {
    ASSET_BY_FILENAME.set(filename, bundledUrl);
  }
}

export function resolveAsset(pathOrUrl: string): string {
  if (!pathOrUrl) return '';
  if (pathOrUrl.startsWith('data:') || pathOrUrl.startsWith('blob:')) {
    return pathOrUrl;
  }
  const cleanPath = pathOrUrl.split('?')[0].split('#')[0];
  const filename = cleanPath.split('/').pop();
  if (filename && ASSET_BY_FILENAME.has(filename)) {
    return ASSET_BY_FILENAME.get(filename) as string;
  }
  return pathOrUrl;
}
