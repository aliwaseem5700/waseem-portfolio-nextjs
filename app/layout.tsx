import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Waseem Ali — Computer Science Undergraduate",
    template: "%s | Waseem Ali",
  },
  description:
    "Personal developer portfolio of Waseem Ali, Computer Science undergraduate and aspiring software engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-950 text-slate-100">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
