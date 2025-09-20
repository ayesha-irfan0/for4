import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NeoTech",
  description: "Futuristic technology website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-200">
        <header className="border-b border-gray-800 bg-gray-950">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-purple-400">NeoTech</h1>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-purple-400">Home</Link>
              <Link href="/about" className="hover:text-purple-400">About</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
