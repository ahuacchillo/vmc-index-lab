import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";

// Mismas fuentes que la v2 (qa/home-index-rebase/layout.tsx) para que Concorde se mida igual; fondo blanco en vez del morado.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--vmc-font-display" });
const mono = Roboto_Mono({ subsets: ["latin"], display: "swap", variable: "--vmc-font-mono" });

export default function HomeMinimalLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <div className={`${display.variable} ${mono.variable}`} style={{ minHeight: "100vh", background: "#ffffff" }}>{children}</div>;
}
