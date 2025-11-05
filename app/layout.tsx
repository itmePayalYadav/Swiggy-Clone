import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";

// ---------------------------------------------
// Font Configuration
// ---------------------------------------------
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

// ---------------------------------------------
// Metadata
// ---------------------------------------------
export const metadata: Metadata = {
  title: "Order Food & Groceries",
  description: "Order your favorite meals seamlessly",
};

// ---------------------------------------------
// Root Layout
// ---------------------------------------------
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased bg-white text-gray-900`}>
        <QueryProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster/>
        </QueryProvider>
      </body>
    </html>
  );
}
