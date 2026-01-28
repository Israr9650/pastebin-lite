import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pastebin Lite | Modern Code Sharing",
  description: "Share code snippets instantly with expiration and view limits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full dark">
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased h-full text-slate-100 font-sans`}
      >
        <div className="flex min-h-screen flex-col relative overflow-hidden">
          <div className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
            {children}
          </div>

          <footer className="py-6 text-center text-xs text-slate-500/60 font-medium">
            <p>&copy; {new Date().getFullYear()} Pastebin Lite. Crafted with code.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
