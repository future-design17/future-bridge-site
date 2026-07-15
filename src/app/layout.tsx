import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Future Bridge | 業務改善・AI活用サポート",
  description: "Future Bridgeは、個人事業主・一人社長・女性起業家のための業務改善、AI活用、データ管理、ITサポートを行うコンサルティングサービスです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full bg-[#fbf8f2]">
      <body
        className="min-h-full bg-[#fbf8f2] text-[#162033]"
        style={{ backgroundColor: "#fbf8f2", color: "#162033" }}
      >
        {children}
      </body>
    </html>
  );
}
