import { NextResponse } from "next/server";
export async function POST(request:Request){
  const data=await request.json();
  if(!data?.email||!data?.name) return NextResponse.json({ok:false,message:"Missing required fields"},{status:400});
  return NextResponse.json({ok:true,message:"Inquiry received",reference:`MOCK-${Date.now()}`});
}
