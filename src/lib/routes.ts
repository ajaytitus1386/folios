export const CONTENT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function projectPath(id: string): string {
  return `/projects/${id}/`;
}

export function postPath(id: string): string {
  return `/posts/${id}/`;
}

export function assertContentId(id: string): void {
  if (!CONTENT_ID_PATTERN.test(id)) {
    throw new Error(
      `Content id "${id}" must be lowercase kebab-case: ${CONTENT_ID_PATTERN}`,
    );
  }
}
