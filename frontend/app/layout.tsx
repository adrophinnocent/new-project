import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Twina Safaris | Premier Tanzania Safaris & Wilderness Expeditions",
  description: "Discover unforgettable Tanzania safari packages: Serengeti wildebeest migration, Ngorongoro Crater tours, Kilimanjaro treks & luxury Zanzibar holidays.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-stone-950 text-stone-100 font-sans" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
