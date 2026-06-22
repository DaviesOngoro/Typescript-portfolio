import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white">
        <nav className="bg-slate-800 shadow-lg">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
            <h1 className="font-bold text-xl">
              My Portfolio
            </h1>

            <div className="space-x-6">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}