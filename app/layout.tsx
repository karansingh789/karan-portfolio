import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karan Singh | Finance, Investment & Automation",
  description: "Finance professional working across investment research, FP&A, controlling, automation and AI.",
  openGraph: { title: "Karan Singh | Finance, Investment & Automation", description: "Finance systems, investment research and automation." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
