import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nomi",
  description: "The personal operating layer for your online presence.",
};

import { Navbar } from "@/components/nomi/navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <Navbar />
          <main className="flex-1 pt-16">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}
