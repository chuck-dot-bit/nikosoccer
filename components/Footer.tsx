import Link from "next/link";
import { RecruitLink } from "@/components/RecruitLink";
import { nav } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">
            nikosoccer<span>.football</span>
          </p>
          <p className="footer-line">Niko Samchuck · Goalkeeper · Class of 2027 · Vancouver, BC</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-note">
          <RecruitLink />
          <p>Niko Shop is a preview, with no affiliate links yet.</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 NikoSoccer / nikosoccer.football</p>
        <nav className="footer-legal" aria-label="Legal">
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
