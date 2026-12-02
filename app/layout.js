import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "TrueCost",
  description: "Descubra quanto realmente custa utilizar aquilo que você compra.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${syne.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
