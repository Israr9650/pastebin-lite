import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  console.log("Healthz called - TEST LOG");
  // throw new Error("TEST LOGGING ERROR");
  try {
    await connectDB();
    return NextResponse.json(
      { ok: true },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false },
      { status: 500 }
    );
  }
}
