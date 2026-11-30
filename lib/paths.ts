/** Must match `basePath` in next.config.ts */
export const BASE_PATH = "/ads";

/** Prefix a root-relative public asset path for the /ads deploy. */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("http")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
