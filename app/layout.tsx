import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100">
        {/* NAVBAR */}
        <header className="border-b border-gray-800">
          <nav className="max-w-6xl mx-auto px-8 py-4 flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/projects" className="hover:text-white">
              Projects
            </Link>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <a
              href="/resume.pdf"
              className="hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            <a
              href="https://github.com/atalha-cmd"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </header>

        {/* PAGE CONTENT */}
        <main>{children}</main>
      </body>
    </html>
  );
}
