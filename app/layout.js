import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});
const dm_sans = DM_Sans({
  variable: "--font--dm--sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata = {
  title: "texttoviral",
  description: "paste a rough thought. get viral, funny, founder, and thread versions instantly.",
  keywords: ["texttoviral", "text to viral", "text to funny", "text to founder", "text to thread"],
  authors: [{ name: "Analshaju", url: "https://x.com/analshaju_" }],
  creator: "Analshaju",
  publisher: "Analshaju",
  openGraph: {
    title: "texttoviral",
    description: "paste a rough thought. get viral, funny, founder, and thread versions instantly.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dm_sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
