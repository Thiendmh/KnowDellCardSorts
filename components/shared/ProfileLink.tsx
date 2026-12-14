"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";

/** "View combined profile" — shown on every deck's results page. */
export function ProfileLink() {
  const t = useT();
  return (
    <Button asChild variant="outline" className="no-print">
      <Link href="/profile">
        <LayoutDashboard />
        {t.profile.linkFromResults}
      </Link>
    </Button>
  );
}
