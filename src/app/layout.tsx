import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EU Company Registry Directory",
  description:
    "Find free European company registries for filings, accounts, and ownership data.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
