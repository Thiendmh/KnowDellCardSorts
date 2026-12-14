"use client";

import { useEffect } from "react";
import { useLanguage } from "@/i18n";

/** Keeps <html lang> in step with the language stored in the Career Values store. */
export function HtmlLangSync() {
  const lang = useLanguage();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
