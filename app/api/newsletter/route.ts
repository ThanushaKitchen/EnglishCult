import { NextResponse } from "next/server";
import { z } from "zod";
import { mysql } from "@/lib/mysql";

const newsletterSchema=z.object({email:z.string().trim().email().max(254)});
export async function POST(request:Request){
  try{
    const parsed=newsletterSchema.safeParse(await request.json());
    if(!parsed.success) return NextResponse.json({ok:false,message:"Enter a valid email address."},{status:400});
    await mysql().execute("INSERT INTO newsletter_subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE email=VALUES(email)",[parsed.data.email]);
    return NextResponse.json({ok:true});
  }catch(error){
    console.error("Newsletter persistence failed",error instanceof Error?error.message:"Unknown error");
    return NextResponse.json({ok:false,message:"Subscription is unavailable right now. Please try again shortly."},{status:503});
  }
}
