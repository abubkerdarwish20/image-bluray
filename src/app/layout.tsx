import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unsplashy - Image Gallery",
  description: "The internet’s source of freely-usable images.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${manrope.variable} font-display antialiased bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-white`}
      >
        <AppHeader />
        {children}
        <AppFooter />
      </body>
    </html>
  );
}
