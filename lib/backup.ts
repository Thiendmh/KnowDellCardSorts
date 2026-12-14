import { z } from "zod";

/** localStorage keys of the four decks (the Career Values key also holds the language). */
export const BACKUP_KEYS = [
  "career-values-v1",
  "motivated-skills-v1",
  "occupational-interest-v1",
  "leisure-activities-v1",
] as const;

export type BackupKey = (typeof BACKUP_KEYS)[number];

const APP_ID = "knowdell-card-sorts";

// What zustand's persist middleware writes: `{ state, version }`. The version
// is kept so each store's own `migrate` runs when an older backup is imported.
const persisted = z.object({
  state: z.record(z.unknown()),
  version: z.number().int().nonnegative(),
});

const backupSchema = z.object({
  app: z.literal(APP_ID),
  formatVersion: z.literal(1),
  exportedAt: z.string(),
  decks: z
    .object({
      "career-values-v1": persisted.optional(),
      "motivated-skills-v1": persisted.optional(),
      "occupational-interest-v1": persisted.optional(),
      "leisure-activities-v1": persisted.optional(),
    })
    .strict(),
});

export type Backup = z.infer<typeof backupSchema>;

/** Collects whatever the decks have saved; `null` when nothing is stored yet. */
export function buildBackup(
  getItem: (key: string) => string | null,
  now: Date,
): Backup | null {
  const decks: Backup["decks"] = {};
  for (const key of BACKUP_KEYS) {
    const raw = getItem(key);
    if (!raw) continue;
    try {
      const parsed = persisted.safeParse(JSON.parse(raw));
      if (parsed.success) decks[key] = parsed.data;
    } catch {
      // unreadable entry — leave it out of the backup
    }
  }
  if (Object.keys(decks).length === 0) return null;
  return { app: APP_ID, formatVersion: 1, exportedAt: now.toISOString(), decks };
}

export function parseBackup(text: string): Backup | null {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return null;
  }
  const parsed = backupSchema.safeParse(json);
  if (!parsed.success) return null;
  return backupDeckKeys(parsed.data).length > 0 ? parsed.data : null;
}

export function backupDeckKeys(backup: Backup): BackupKey[] {
  return BACKUP_KEYS.filter((k) => backup.decks[k] !== undefined);
}

/** Writes only the decks present in the backup; other decks are left alone. */
export function applyBackup(
  backup: Backup,
  setItem: (key: string, value: string) => void,
): void {
  for (const key of backupDeckKeys(backup)) {
    setItem(key, JSON.stringify(backup.decks[key]));
  }
}

export function backupFileName(now: Date): string {
  return `knowdell-backup-${now.toISOString().slice(0, 10)}.json`;
}
