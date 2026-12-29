const files = import.meta.glob("../assets/preview-*", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

/** Retourne l'URL (intégrée dans le fichier HTML) d'un aperçu de la bibliothèque. */
export function mediaUrl(file: string): string {
  return files[`../assets/${file}`] ?? "";
}
