import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Security Learning Lab",
  description: "CSRF, XSS, and cookie security demonstrations with evidence capture"
};

const links = [
  { href: "/", label: "Overview" },
  { href: "/csrf", label: "CSRF" },
  { href: "/xss", label: "XSS" },
  { href: "/cookies", label: "Cookies" },
  { href: "/evidence", label: "Evidence" },
  { href: "/reflection", label: "Reflection" }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="brand">
              <strong>Security Learning Lab</strong>
              <span>Common security knowledge: CSRF, XSS, and cookie hardening</span>
            </div>
            <nav className="nav" aria-label="Security lab routes">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
