"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "./config";
import { DICT, type Dict } from "./dict";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useDict(): Dict {
  return DICT[useContext(LocaleContext)];
}
