
import type { ReactNode } from "react";
import type { Metadata } from "next";

import "../globals.css";

import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: SITE_CONFIG.name,

  description: SITE_CONFIG.description.en,

  robots: {
    index: false,
    follow: false,
  },
};

interface EntryLayoutProps {
  children: ReactNode;
}

export default function EntryLayout({
  children,
}: EntryLayoutProps) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
