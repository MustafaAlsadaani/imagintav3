import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InitialLoader from "@/components/layout/InitialLoader";
import { CursorProvider } from "@/context/CursorContext";
import CustomCursor from "@/components/ui/CustomCursor";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Imaginta - Premium Digital Agency",
  description: "Crafting exceptional digital experiences",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} ${playfair.variable}`}>
      <body>
        <CursorProvider>
          <CustomCursor />
          {/* Vignette Overlay - Focus the eye on content */}
          <div
            className="fixed inset-0 z-40 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.4)_100%)]"
            aria-hidden="true"
          />
          <InitialLoader>
            <Navbar />
            {children}
            <Footer />
          </InitialLoader>
        </CursorProvider>
      </body>
    </html>
  );
}
