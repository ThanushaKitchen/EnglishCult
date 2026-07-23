import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsApp } from "@/components/WhatsApp";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "[INSTITUTE_NAME] | English & Overseas Education Coaching", template: "%s | [INSTITUTE_NAME]" },
  description: "IELTS coaching, GRE verbal guidance, SOP writing and review, English communication, soft skills, interviews and academic writing support.",
  keywords: ["IELTS coaching","GRE verbal coaching","SOP writing service","English communication training","Spoken English classes","College communication training","Academic writing support"],
  openGraph: { title: "[INSTITUTE_NAME]", description: "Personalized guidance for stronger scores, clearer communication and better academic opportunities.", type: "website", images: [{url:"/og.png",width:1200,height:630,alt:"Master English. Strengthen Your Story. Achieve Your Academic Goals."}] },
  twitter: { card: "summary_large_image", title: "[INSTITUTE_NAME]", description: "English communication and overseas education coaching.", images:["/og.png"] },
};

const schema = {"@context":"https://schema.org","@graph":[
  {"@type":"EducationalOrganization","name":"[INSTITUTE_NAME]","email":"[EMAIL_ADDRESS]","telephone":"[PHONE_NUMBER]","address":"[LOCATION]","description":"English communication and overseas education training institute."},
  {"@type":"Person","name":"[TRAINER_NAME]","jobTitle":"English Communication Trainer","description":"MA in English Literature with more than 20 years of training experience."},
  {"@type":"Course","name":"IELTS Training","provider":{"@type":"EducationalOrganization","name":"[INSTITUTE_NAME]"}},
]};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/><div id="main">{children}</div><Footer/><WhatsApp/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></body></html>;
}
