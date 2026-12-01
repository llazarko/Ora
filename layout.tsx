import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUXor — Time, Distinctly Yours",
  description: "Discover exceptional timepieces from the world's most distinctive watchmakers.",
  applicationName: "LUXor",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
