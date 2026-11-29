import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exchange 404 · The Night Line",
  description: "A telephone exchange that closed years ago. One line still answers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
