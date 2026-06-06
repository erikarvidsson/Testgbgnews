import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GBG NU – Göteborgs puls",
    template: "%s | GBG NU",
  },
  description: "Nöje, krogar, konserter och allt som händer i Göteborg. Din guide till stadens puls.",
  keywords: ["Göteborg", "nöje", "krogar", "konserter", "evenemang", "nattliv", "kultur"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body className="min-h-screen bg-[#fafaf8] text-[#0a0a0a]">
        {children}
      </body>
    </html>
  );
}
