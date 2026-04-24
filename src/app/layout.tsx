import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { EntryGate } from "@/components/EntryGate";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TFD Properties | Premium Property Discovery",
  description:
    "A cinematic property discovery platform for luxury real estate buyers, investors, developers, and brokers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.body.dataset.entryGatePreviousOverflow=document.body.style.overflow||"";document.documentElement.dataset.entryGatePreviousOverscroll=document.documentElement.style.overscrollBehavior||"";document.body.style.overflow="hidden";document.documentElement.style.overscrollBehavior="none";document.documentElement.classList.add("entry-gate-running");}}catch(e){}',
          }}
        />
        <EntryGate />
        <LenisProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
