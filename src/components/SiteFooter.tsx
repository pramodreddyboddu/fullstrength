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
          <Link href="/claude">Claude playbook</Link>
          <Link href="/gemini">Gemini playbook</Link>
          <Link href="/how-we-update">How we update</Link>
        </div>
      </div>
    </footer>
  );
}
