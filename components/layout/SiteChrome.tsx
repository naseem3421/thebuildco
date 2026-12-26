"use client";

import React from "react";
import { usePathname } from "next/navigation";

// Ad landing pages hide the site header, footer and sticky bar so visitors have one job: enquire.
const BARE_ROUTES = ["/lp"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return BARE_ROUTES.includes(pathname) ? null : <>{children}</>;
}
