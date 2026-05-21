import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  // Replace this stub with your CRM, email provider, or WhatsApp automation when going live.
  console.log("ELARA inquiry received", payload);

  return NextResponse.json({
    ok: true,
    message: "Inquiry received",
  });
}
