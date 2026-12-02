import Link from "next/link";

const links = [
  { href: "/claude", label: "Claude" },
  { href: "/gemini", label: "Gemini" },
  { href: "/how-we-update", label: "How we update" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand-mark" aria-label="Fullstrength home">
          <span className="brand-mark__signal" aria-hidden />
          Fullstrength
        </Link>
        <nav className="header-nav" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="header-nav__link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
