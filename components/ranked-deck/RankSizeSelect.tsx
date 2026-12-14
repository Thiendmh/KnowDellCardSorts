"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RANK_SIZES, type RankSize } from "@/types/rankedDeck";
import type { RankedDeckStrings } from "./types";

interface Props {
  value: RankSize;
  onChange: (n: RankSize) => void;
  /** Cards in the rank-eligible bucket; sizes above this are disabled. */
  eligibleCount: number;
  strings: RankedDeckStrings["rank"];
}

export function RankSizeSelect({ value, onChange, eligibleCount, strings }: Props) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-clay-stone">{strings.sizeSelectLabel}</label>
      <Select
        value={String(value)}
        onValueChange={(v) => onChange(Number(v) as RankSize)}
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {RANK_SIZES.map((n) => {
            const disabled = n > eligibleCount;
            return (
              <SelectItem
                key={n}
                value={String(n)}
                disabled={disabled}
                title={disabled ? strings.sizeDisabledHint(n) : undefined}
              >
                {strings.sizeOption(n)}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}
