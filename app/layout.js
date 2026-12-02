import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "TrueCost",
  description: "Descubra quanto realmente custa utilizar aquilo que você compra.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={figtree.variable}>{children}</body>
    </html>
  );
}
