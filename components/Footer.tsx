import Link from "next/link";
import { Camera, BriefcaseBusiness, Video } from "lucide-react";
import { nav, services, site } from "@/data/site";
import { NewsletterForm } from "./Forms";

export function Footer() {
  return <footer>
    <div className="footer-grid">
      <div><div className="brand footer-brand"><span className="logo-mark">EG</span><b>{site.name}</b></div><p>Personalized guidance for stronger scores, clearer communication and better academic opportunities.</p><div className="socials"><a href={site.social.instagram} aria-label="Instagram"><Camera/></a><a href={site.social.linkedin} aria-label="LinkedIn"><BriefcaseBusiness/></a><a href={site.social.youtube} aria-label="YouTube"><Video/></a></div></div>
      <div><h3>Quick links</h3>{nav.slice(1).map(([l,h])=><Link href={h} key={h}>{l}</Link>)}</div>
      <div><h3>Programs</h3>{services.slice(0,6).map(s=><Link href={`/services#${s.slug}`} key={s.slug}>{s.title}</Link>)}</div>
      <div><h3>Stay informed</h3><p>Monthly guidance for tests, applications and communication.</p><NewsletterForm compact/><p className="contact-mini">{site.phone}<br/>{site.email}<br/>{site.location}</p></div>
    </div>
    <div className="legal-links"><Link href="/legal#privacy">Privacy Policy</Link><Link href="/legal#terms">Terms & Conditions</Link><Link href="/legal#refund">Refund Policy</Link><Link href="/legal#integrity">Academic Integrity</Link><span>© {new Date().getFullYear()} {site.name}</span></div>
  </footer>;
}
