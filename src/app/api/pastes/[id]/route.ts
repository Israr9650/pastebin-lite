import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";
import { getCurrentTime } from "@/lib/time";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await connectDB();
    const now = getCurrentTime(request);


    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return NextResponse.json(
        { error: "Paste not found" },
        { status: 404 }
      );
    }

    const paste = await Paste.findOneAndUpdate(
      {
        _id: id,
        $and: [
          {
            $or: [
              { expiresAt: null },
              { expiresAt: { $gt: now } },
            ],
          },
          {
            $or: [
              { maxViews: null },
              { $expr: { $lt: ["$views", "$maxViews"] } },
            ],
          },
        ],
      },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!paste) {
      return NextResponse.json(
        { error: "Paste not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      content: paste.content,
      remaining_views:
        paste.maxViews === null
          ? null
          : paste.maxViews - paste.views,
      expires_at: paste.expiresAt,
    });
  } catch (error) {
    console.error("Get paste error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
