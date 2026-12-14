import { describe, expect, it } from "vitest";
import {
  applyBackup,
  backupDeckKeys,
  backupFileName,
  buildBackup,
  parseBackup,
} from "@/lib/backup";

const now = new Date("2026-12-14T10:00:00Z");
const saved: Record<string, string> = {
  "career-values-v1": JSON.stringify({ state: { language: "en" }, version: 1 }),
  "leisure-activities-v1": JSON.stringify({ state: { buckets: {} }, version: 2 }),
  "motivated-skills-v1": "not json",
  unrelated: JSON.stringify({ state: {}, version: 1 }),
};
const getItem = (k: string) => saved[k] ?? null;

describe("buildBackup", () => {
  it("collects readable deck entries only", () => {
    const b = buildBackup(getItem, now)!;
    expect(b.app).toBe("knowdell-card-sorts");
    expect(b.exportedAt).toBe("2026-12-14T10:00:00.000Z");
    expect(backupDeckKeys(b)).toEqual(["career-values-v1", "leisure-activities-v1"]);
  });
  it("returns null when nothing is saved", () => {
    expect(buildBackup(() => null, now)).toBeNull();
  });
  it("names the file by date", () => {
    expect(backupFileName(now)).toBe("knowdell-backup-2026-12-14.json");
  });
});

describe("parseBackup", () => {
  const good = JSON.stringify(buildBackup(getItem, now));

  it("round-trips an exported backup", () => {
    expect(parseBackup(good)).toEqual(buildBackup(getItem, now));
  });
  it.each([
    ["not json", "{"],
    ["another app", JSON.stringify({ ...JSON.parse(good), app: "other" })],
    ["unknown deck key", JSON.stringify({ ...JSON.parse(good), decks: { evil: { state: {}, version: 1 } } })],
    ["no decks", JSON.stringify({ ...JSON.parse(good), decks: {} })],
    ["malformed deck", JSON.stringify({ ...JSON.parse(good), decks: { "career-values-v1": { state: "x", version: 1 } } })],
  ])("rejects %s", (_name, text) => {
    expect(parseBackup(text)).toBeNull();
  });
});

describe("applyBackup", () => {
  it("writes only the decks in the backup, in persist format", () => {
    const written: Record<string, string> = {};
    applyBackup(buildBackup(getItem, now)!, (k, v) => (written[k] = v));
    expect(Object.keys(written).sort()).toEqual(["career-values-v1", "leisure-activities-v1"]);
    expect(JSON.parse(written["leisure-activities-v1"])).toEqual({ state: { buckets: {} }, version: 2 });
  });
});
