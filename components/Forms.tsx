"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LoaderCircle } from "lucide-react";

const schema = z.object({ name: z.string().min(2, "Please enter at least 2 characters"), email: z.string().email("Enter a valid email"), phone: z.string().min(7, "Enter a valid phone number"), service: z.string().min(1, "Choose a service"), mode: z.string().min(1, "Choose a learning mode"), message: z.string().min(10, "Tell us a little more"), contactPerson: z.string().optional(), students: z.string().regex(/^\d+$/, "Enter a valid student count").optional().or(z.literal("")), startDate: z.string().optional() });
type FormData = z.infer<typeof schema>;

export function ContactForm({college=false}:{college?:boolean}) {
  const [sent,setSent]=useState(false);
  const [submitError,setSubmitError]=useState("");
  const form=useForm<FormData>({resolver:zodResolver(schema)});
  const submit=async(data:FormData)=>{setSubmitError("");try{const response=await fetch("/api/inquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:college?"college":"consultation",...data})});const result=await response.json();if(!response.ok)throw new Error(result.message||"Submission failed");setSent(true);form.reset();}catch(error){setSubmitError(error instanceof Error?error.message:"We could not send your inquiry. Please try again.");}};
  if(sent) return <div className="success" role="status"><b>Thank you — your inquiry has been received.</b><p>We’ll respond using the contact details you provided.</p><button className="text-button" onClick={()=>setSent(false)}>Send another inquiry</button></div>;
  return <form onSubmit={form.handleSubmit(submit)} className="form-grid" noValidate>
    <Field label={college?"College name":"Full name"} error={form.formState.errors.name?.message}><input {...form.register("name")} placeholder={college?"College or institution name":"Your full name"}/></Field>
    <Field label="Email" error={form.formState.errors.email?.message}><input type="email" {...form.register("email")} placeholder="you@example.com"/></Field>
    <Field label="Phone number" error={form.formState.errors.phone?.message}><input type="tel" {...form.register("phone")} placeholder="Your phone number"/></Field>
    <Field label={college?"Preferred program":"Service of interest"} error={form.formState.errors.service?.message}><select {...form.register("service")}><option value="">Select an option</option><option>IELTS Training</option><option>GRE Preparation</option><option>SOP Writing & Review</option><option>Communication Skills</option><option>Interview Preparation</option><option>Academic Writing</option><option>College Group Training</option></select></Field>
    <Field label={college?"Preferred training mode":"Preferred learning mode"} error={form.formState.errors.mode?.message}><select {...form.register("mode")}><option value="">Select a mode</option><option>Online</option><option>Offline / On campus</option><option>Hybrid</option></select></Field>
    {college && <><Field label="Contact person & designation"><input {...form.register("contactPerson")} placeholder="Name, designation"/></Field><Field label="Number of students"><input {...form.register("students")} type="number" min="1" placeholder="Estimated cohort size"/></Field><Field label="Expected start date"><input {...form.register("startDate")} type="date"/></Field></>}
    <Field label="Message" error={form.formState.errors.message?.message} wide><textarea {...form.register("message")} rows={5} placeholder="Tell us about your goals, timeline, or questions."/></Field>
    {submitError&&<p className="form-error" role="alert">{submitError}</p>}
    <button className="button submit" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting?<><LoaderCircle className="spin"/> Sending…</>:college?"Request a Training Proposal":"Send Inquiry"}</button>
  </form>;
}
function Field({label,error,wide,children}:{label:string,error?:string,wide?:boolean,children:React.ReactNode}){return <label className={wide?"field wide":"field"}><span>{label}</span>{children}{error&&<small role="alert">{error}</small>}</label>}

export function NewsletterForm({compact=false}:{compact?:boolean}) {
  const [status,setStatus]=useState<"idle"|"loading"|"done"|"error">("idle");
  const [error,setError]=useState("");
  return <form className={compact?"newsletter compact":"newsletter"} onSubmit={async e=>{e.preventDefault();setStatus("loading");setError("");const formData=new FormData(e.currentTarget);try{const response=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:formData.get("email")})});const result=await response.json();if(!response.ok)throw new Error(result.message||"Subscription failed");setStatus("done");}catch(error){setStatus("error");setError(error instanceof Error?error.message:"Please try again.");}}}>
    {status==="done"?<p className="newsletter-done" role="status">You’re on the list.</p>:<><label className="sr-only" htmlFor={compact?"footer-email":"resource-email"}>Email address</label><input name="email" id={compact?"footer-email":"resource-email"} type="email" required placeholder="Email address"/><button className="button" disabled={status==="loading"}>{status==="loading"?"Joining…":"Subscribe"}</button>{status==="error"&&<small className="newsletter-error" role="alert">{error}</small>}</>}
  </form>;
}
