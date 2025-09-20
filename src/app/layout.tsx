import React from "react";
import "./globals.css";

export const metadata = {
  title: "My Next.js App",
  description: "Simple Next.js project with TailwindCSS + TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center px-6 py-8">
        <header className="w-full max-w-5xl flex justify-between items-center py-4 border-b">
          <h1 className="text-2xl font-bold">My Website</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-blue-600">Home</a>
            <a href="/about" className="hover:text-blue-600">About</a>
            <a href="/contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </header>
        <main className="w-full max-w-5xl flex-1 py-8">{children}</main>
        <footer className="w-full max-w-5xl text-center py-4 border-t text-sm text-gray-500">
          © {new Date().getFullYear()} My Website
        </footer>
      </body>
    </html>
  );
}
