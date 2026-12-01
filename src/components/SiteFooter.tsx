import Link from "next/link";
import { footerNav, safety, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="ftr" data-tone="oscuro">
      <div className="wrap">
        <p className="ftr__big" aria-hidden="true">
          square.
        </p>
        <div className="ftr__cols">
          <div>
            <p className="label">status</p>
            <p className="measure">{site.status}</p>
            <p className="measure soft">{safety[2]}</p>
          </div>
          <div>
            <p className="label">site</p>
            <ul>
              {footerNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">transparency</p>
            <ul>
              <li><Link href="/research#sources">source registry</Link></li>
              <li><Link href="/research#status">development status</Link></li>
              <li><Link href="/faq">product status</Link></li>
            </ul>
          </div>
        </div>
        <div className="ftr__fine label">
          <span>Not medical advice. Nothing here is a treatment, a cure or an approved product.</span>
          <span>© 2026 square</span>
        </div>
      </div>
    </footer>
  );
}
