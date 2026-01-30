import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";
import { getCurrentTime } from "@/lib/time";

export async function POST(request: Request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { content, ttl_seconds, max_views } = body;


  if (
    typeof content !== "string" ||
    content.length === 0
  ) {
    return NextResponse.json(
      { error: "content must be a non-empty string" },
      { status: 400 }
    );
  }


  if (
    ttl_seconds !== undefined &&
    (!Number.isInteger(ttl_seconds) || ttl_seconds < 1)
  ) {
    return NextResponse.json(
      { error: "ttl_seconds must be integer >= 1" },
      { status: 400 }
    );
  }


  if (
    max_views !== undefined &&
    (!Number.isInteger(max_views) || max_views < 1)
  ) {
    return NextResponse.json(
      { error: "max_views must be integer >= 1" },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const now = getCurrentTime(request);
    const expiresAt =
      ttl_seconds !== undefined
        ? new Date(now.getTime() + ttl_seconds * 1000)
        : null;

    const paste = await Paste.create({
      content,
      expiresAt,
      maxViews: max_views ?? null,
    });

    const host = request.headers.get("host");
    const protocol = host?.includes("localhost") ? "http" : "https";
    const baseUrl = `${protocol}://${host}`;

    return NextResponse.json(
      {
        id: paste._id.toString(),
        url: `${baseUrl}/p/${paste._id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Paste creation error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
