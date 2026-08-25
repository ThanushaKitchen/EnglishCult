import { NextResponse } from "next/server";
import { z } from "zod";
import { mysql } from "@/lib/mysql";

const inquirySchema = z.object({
  type: z.enum(["consultation", "college"]), name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254), phone: z.string().trim().min(7).max(40),
  service: z.string().trim().min(1).max(160), mode: z.string().trim().min(1).max(80),
  message: z.string().trim().min(10).max(5000), contactPerson: z.string().trim().max(160).optional().default(""),
  students: z.coerce.number().int().positive().max(100000).optional(), startDate: z.string().trim().max(10).optional().default(""),
});

export async function POST(request:Request){
  try {
    const parsed=inquirySchema.safeParse(await request.json());
    if(!parsed.success) return NextResponse.json({ok:false,message:"Please check the form details and try again."},{status:400});
    const data=parsed.data;
    const result=await mysql().execute(
      `INSERT INTO inquiries (inquiry_type,name,email,phone,service,learning_mode,message,contact_person,student_count,expected_start_date)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [data.type,data.name,data.email,data.phone,data.service,data.mode,data.message,data.contactPerson||null,data.students??null,data.startDate||null]
    );
    return NextResponse.json({ok:true,message:"Inquiry received",reference:`EC-${result.insertId}`});
  } catch(error) {
    console.error("Inquiry persistence failed",error instanceof Error?error.message:"Unknown error");
    return NextResponse.json({ok:false,message:"We could not save your inquiry right now. Please try again shortly."},{status:503});
  }
}
