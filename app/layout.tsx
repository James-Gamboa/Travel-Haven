import type { Metadata } from "next";
import { Roboto, Cinzel, Lancelot, Babylonica } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-cinzel",
});

const lancelot = Lancelot({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lancelot",
});

const babylonica = Babylonica({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-babylonica",
});

export const metadata: Metadata = {
  title: {
    default: "Travel Haven",
    template: "%s | Travel Haven",
  },
  description:
    "Discover travel destinations and hotels with Travel Haven — an Airbnb-inspired experience.",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${roboto.variable} ${cinzel.variable} ${lancelot.variable} ${babylonica.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden bg-white"
      >
        <SmoothScrollProvider>
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
};

export default RootLayout;
