export interface ProfileTextList {
  title?: string;
  items: string[];
  numbered?: boolean;
}

export interface ProfileTextSection {
  title: string;
  lists: ProfileTextList[];
}

/** Plain-text version of the combined profile, for the clipboard. */
export function buildProfileText(
  header: string,
  sections: ProfileTextSection[],
): string {
  const lines: string[] = [header, "=".repeat(header.length)];
  for (const section of sections) {
    lines.push("", section.title.toUpperCase());
    for (const list of section.lists) {
      if (list.items.length === 0) continue;
      if (list.title) lines.push(`${list.title}:`);
      list.items.forEach((item, i) =>
        lines.push(list.numbered ? `  ${i + 1}. ${item}` : `  · ${item}`),
      );
    }
  }
  return lines.join("\n");
}
