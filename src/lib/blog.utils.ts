/** Convierte un texto en slug: minúsculas, sin acentos, separado por guiones. */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/** Índice del artículo a partir de los títulos H2 y H3 del Markdown. */
export function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  const used = new Set<string>();

  for (const line of markdown.split("\n")) {
    const match = /^(##|###)\s+(.*)$/.exec(line.trim());
    if (!match) continue;
    const text = match[2].replace(/[*_`]/g, "").trim();
    let id = slugify(text) || `seccion-${items.length + 1}`;
    let n = 2;
    while (used.has(id)) id = `${id}-${n++}`;
    used.add(id);
    items.push({ id, text, level: match[1] === "##" ? 2 : 3 });
  }

  return items;
}
