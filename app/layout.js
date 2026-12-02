import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "TrueCost",
  description: "Descubra quanto realmente custa utilizar aquilo que você compra.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${instrumentSerif.variable} ${instrumentSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
