import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-brand">Fullstrength</p>
          <p className="footer-copy">
            Learn the tool. Practice one skill. Build with its full strength.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/claude">Claude tools</Link>
          <Link href="/gemini">Gemini tools</Link>
          <Link href="/whats-new">What’s new</Link>
          <Link href="/how-we-update">How we keep this current</Link>
        </div>
      </div>
    </footer>
  );
}
