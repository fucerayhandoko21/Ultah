import "./globals.css";
import { config } from "./config";

export const metadata = {
  title: `Selamat Ulang Tahun, ${config.panggilan}`,
  description: `Ulang tahun ke-${config.umur} ${config.nama}`,
  robots: { index: false, follow: false },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#2a0f2e" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
