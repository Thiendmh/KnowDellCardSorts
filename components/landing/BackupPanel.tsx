"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ResetDialog } from "@/components/shared/ResetDialog";
import { useT } from "@/i18n";
import {
  applyBackup,
  backupDeckKeys,
  backupFileName,
  buildBackup,
  parseBackup,
  type Backup,
} from "@/lib/backup";
import { useCardSortStore } from "@/store/useCardSortStore";
import { useMotivatedSkillsStore } from "@/store/useMotivatedSkillsStore";
import { useOccupationalInterestStore } from "@/store/useOccupationalInterestStore";
import { useLeisureActivitiesStore } from "@/store/useLeisureActivitiesStore";

const STORES = [
  useCardSortStore,
  useMotivatedSkillsStore,
  useOccupationalInterestStore,
  useLeisureActivitiesStore,
];

/** Export / import of everything the app keeps in localStorage. */
export function BackupPanel() {
  const t = useT();
  const h = t.home;
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Backup | null>(null);

  function handleExport() {
    const now = new Date();
    const backup = buildBackup((k) => window.localStorage.getItem(k), now);
    if (!backup) {
      toast.info(h.nothingToExport);
      return;
    }
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = backupFileName(now);
    a.click();
    URL.revokeObjectURL(url);
    toast.success(h.exported);
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    const backup = parseBackup(await file.text());
    if (!backup) {
      toast.error(h.importInvalid);
      return;
    }
    setPending(backup);
  }

  async function handleImportConfirm() {
    if (!pending) return;
    applyBackup(pending, (k, v) => window.localStorage.setItem(k, v));
    setPending(null);
    // Each store re-reads its key and runs its own version migration.
    await Promise.all(STORES.map((s) => s.persist.rehydrate()));
    toast.success(h.imported);
  }

  return (
    <section className="border-t border-clay-oat py-10 no-print">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="max-w-xl">
          <h2 className="text-base font-bold text-clay-black">{h.dataTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-clay-stone">
            {h.dataBody}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download />
            {h.exportBtn}
          </Button>
          <Button variant="outline" onClick={() => fileInput.current?.click()}>
            <Upload />
            {h.importBtn}
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFile}
            data-testid="backup-file-input"
          />
        </div>
      </div>
      <ResetDialog
        open={pending !== null}
        onOpenChange={(open) => !open && setPending(null)}
        onConfirm={handleImportConfirm}
        title={h.importConfirmTitle}
        body={h.importConfirmBody(pending ? backupDeckKeys(pending).length : 0)}
        confirmLabel={h.importConfirm}
      />
    </section>
  );
}
