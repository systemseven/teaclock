import type { Metadata } from "next";
import { Alegreya_Sans, Young_Serif } from "next/font/google";
import Link from "next/link";
import { CartLink } from "@/components/cart-link";
import "./globals.css";

const youngSerif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-young-serif" });
const alegreyaSans = Alegreya_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-alegreya-sans",
});

export const metadata: Metadata = {
  title: { default: "Tea Clock", template: "%s | Tea Clock" },
  description: "Loose leaf teas, and clocks to steep them by.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${alegreyaSans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-cream font-sans text-lg text-ink lining-nums">
        <header className="on-forest bg-forest text-cream">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5">
            <Link href="/" className="font-display text-2xl">
              Tea Clock
            </Link>
            <nav aria-label="Main" className="flex gap-6">
              <Link href="/#teas" className="hover:underline">
                Teas
              </Link>
              <Link href="/#clocks" className="hover:underline">
                Clocks
              </Link>
              <CartLink />
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <p className="wrap py-8 text-muted">
            Tea Clock is a class demo. Payments run in Stripe test mode and nothing ships.
          </p>
        </footer>
      </body>
    </html>
  );
}
