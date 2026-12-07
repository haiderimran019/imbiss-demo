import type { Metadata, Viewport } from "next";
import { Fredoka, Inter } from "next/font/google";
import { BranchPicker } from "@/components/BranchPicker";
import { CartBar } from "@/components/CartBar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StoreProvider } from "@/components/StoreProvider";
import { BRAND } from "@/lib/config";
import "./globals.css";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${BRAND.name} (concept demo)`, template: `%s · ${BRAND.name} concept demo` },
  description: "Unofficial concept demo of an ordering site for Imbiss, Lahore. Not an official Imbiss site.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#2f474d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fredoka.variable} ${inter.variable} font-sans antialiased`}>
        <StoreProvider>
          <Header />
          <main className="min-h-[70dvh]">{children}</main>
          <Footer />
          <CartBar />
          <CartDrawer />
          <BranchPicker />
        </StoreProvider>
      </body>
    </html>
  );
}
