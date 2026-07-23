"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";

const schema = z.object({ name: z.string().min(2, "Please enter at least 2 characters"), email: z.string().email("Enter a valid email"), phone: z.string().min(7, "Enter a valid phone number"), service: z.string().min(1, "Choose a service"), mode: z.string().min(1, "Choose a learning mode"), message: z.string().min(10, "Tell us a little more") });
type FormData = z.infer<typeof schema>;

export function ContactForm({college=false}:{college?:boolean}) {
  const [sent,setSent]=useState(false);
  const form=useForm<FormData>({resolver:zodResolver(schema)});
  const submit=async(data:FormData)=>{await fetch("/api/inquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:college?"college":"consultation",...data})});setSent(true);form.reset();};
  if(sent) return <div className="success" role="status"><b>Thank you — your inquiry has been received.</b><p>We’ll respond using the contact details you provided.</p><button className="text-button" onClick={()=>setSent(false)}>Send another inquiry</button></div>;
  return <form onSubmit={form.handleSubmit(submit)} className="form-grid" noValidate>
    <Field label={college?"College name":"Full name"} error={form.formState.errors.name?.message}><input {...form.register("name")} placeholder={college?"College or institution name":"Your full name"}/></Field>
    <Field label="Email" error={form.formState.errors.email?.message}><input type="email" {...form.register("email")} placeholder="you@example.com"/></Field>
    <Field label="Phone number" error={form.formState.errors.phone?.message}><input type="tel" {...form.register("phone")} placeholder="Your phone number"/></Field>
    <Field label={college?"Preferred program":"Service of interest"} error={form.formState.errors.service?.message}><select {...form.register("service")}><option value="">Select an option</option><option>IELTS Training</option><option>GRE Preparation</option><option>SOP Writing & Review</option><option>Communication Skills</option><option>Interview Preparation</option><option>Academic Writing</option><option>College Group Training</option></select></Field>
    <Field label={college?"Preferred training mode":"Preferred learning mode"} error={form.formState.errors.mode?.message}><select {...form.register("mode")}><option value="">Select a mode</option><option>Online</option><option>Offline / On campus</option><option>Hybrid</option></select></Field>
    {college && <><Field label="Contact person & designation"><input placeholder="Name, designation"/></Field><Field label="Number of students"><input type="number" min="1" placeholder="Estimated cohort size"/></Field><Field label="Expected start date"><input type="date"/></Field></>}
    <Field label="Message" error={form.formState.errors.message?.message} wide><textarea {...form.register("message")} rows={5} placeholder="Tell us about your goals, timeline, or questions."/></Field>
    <button className="button submit" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting?<><LoaderCircle className="spin"/> Sending…</>:college?"Request a Training Proposal":"Send Inquiry"}</button>
  </form>;
}
function Field({label,error,wide,children}:{label:string,error?:string,wide?:boolean,children:React.ReactNode}){return <label className={wide?"field wide":"field"}><span>{label}</span>{children}{error&&<small role="alert">{error}</small>}</label>}

export function NewsletterForm({compact=false}:{compact?:boolean}) {
  const [status,setStatus]=useState<"idle"|"loading"|"done">("idle");
  return <form className={compact?"newsletter compact":"newsletter"} onSubmit={async e=>{e.preventDefault();setStatus("loading");await new Promise(r=>setTimeout(r,500));setStatus("done")}}>
    {status==="done"?<p className="newsletter-done" role="status">You’re on the list.</p>:<><label className="sr-only" htmlFor={compact?"footer-email":"resource-email"}>Email address</label><input id={compact?"footer-email":"resource-email"} type="email" required placeholder="Email address"/><button className="button" disabled={status==="loading"}>{status==="loading"?"Joining…":"Subscribe"}</button></>}
  </form>;
}
