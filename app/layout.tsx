import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sea Charge | Snelladen op de gracht",
  description: "Mobiele snellaadservice voor elektrische sloepen in Amsterdam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
