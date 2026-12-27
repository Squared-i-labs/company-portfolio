import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import GlobalFX from "@/components/GlobalFX";
import Palette from "@/components/Palette";
import MobileMenu from "@/components/MobileMenu";
import MobileDock from "@/components/MobileDock";

export const viewport = { themeColor: "#070b14", viewportFit: "cover" };

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  metadataBase: new URL("https://squared-i.com"),
  openGraph: { images: ["/brand/logo-full.jpg"] },
  title: { default: "squared-i | Engineering intelligent software", template: "%s | squared-i" },
  description:
    "squared-i is a software engineering company building product, AI, cloud and security solutions for ambitious businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <Preloader />
        <GlobalFX />
        <Palette />
        <Header />
        <MobileMenu />
        <main>{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}
