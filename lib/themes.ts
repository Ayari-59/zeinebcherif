// Jeux de couleurs proposés dans l'admin. Les couleurs effectives sont
// définies dans app/globals.css ([data-theme=…]) ; ici : id, libellé et
// pastilles d'aperçu pour le sélecteur.
export const THEMES = [
  { id: "rose", label: "Prune & rose (classique)", bg: "#140a11", accent: "#d68a9e" },
  { id: "nuit", label: "Bleu nuit & rose", bg: "#070d1a", accent: "#d68a9e" },
  { id: "emeraude", label: "Émeraude & champagne", bg: "#06110d", accent: "#d9c08a" },
  { id: "bordeaux", label: "Bordeaux & cuivre", bg: "#140808", accent: "#cd7f4e" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export function isThemeId(value: string): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}
