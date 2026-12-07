import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crucible Solar Yield Companion",
  description:
    "Post-install energy yield, degradation, battery health and lifecycle tracking for solar customers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-crucible-dark text-white antialiased">
        <header className="border-b border-zinc-800 bg-black/60 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-crucible-orange text-sm font-bold">
                ⬡
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide">
                  CRUCIBLE
                </div>
                <div className="text-xs text-zinc-400">Solar Yield Companion</div>
              </div>
            </div>
            <div className="text-xs text-zinc-500">Installer Portal · Demo</div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
