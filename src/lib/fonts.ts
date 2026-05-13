import { Libre_Bodoni, Montserrat } from "next/font/google";

export const fontSans = Montserrat({
  variable: "--font-sans-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** High-contrast serif for book titles (editorial / Didot-like). */
export const fontDisplay = Libre_Bodoni({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});
