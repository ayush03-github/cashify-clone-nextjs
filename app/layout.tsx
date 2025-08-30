import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "GizmoTrade — Buy & Sell Smartphones",
  description: "A Cashify-like MVP built with Next.js + Tailwind.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="container py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold text-xl">GizmoTrade</Link>
            <nav className="flex gap-4">
              <Link href="/buy" className="hover:underline">Buy Phones</Link>
              <Link href="/sell" className="hover:underline">Sell Phones</Link>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t mt-16">
          <div className="container py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} GizmoTrade
          </div>
        </footer>
      </body>
    </html>
  );
}
