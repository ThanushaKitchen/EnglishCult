import { MessageCircle } from "lucide-react";
import Link from "next/link";
export function WhatsApp(){return <><a className="whatsapp" href="[WHATSAPP_URL]" aria-label="Contact us on WhatsApp"><MessageCircle/></a><Link className="mobile-consult" href="/contact#consultation">Book Free Consultation</Link></>}
