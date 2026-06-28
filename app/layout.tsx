import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinAI",
  description: "AI Powered Personal Finance Manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo-sm.png" sizes="any" />
      </head>

      <body className={`${inter.className} min-h-screen`}>
        <ClerkProvider>
          <Header />

          <main className="min-h-screen pt-24">
            {children}
          </main>

          <Toaster richColors />

          <footer className="bg-blue-50 py-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>© 2026 FinAI • Developed by Varshini</p>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}