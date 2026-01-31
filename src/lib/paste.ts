import { connectDB } from "@/lib/db";
import Paste, { IPasteDocument } from "@/models/Paste";
import { headers } from "next/headers";

export interface PasteMetadata {
    _id: string;
    expiresAt: Date | null;
    maxViews: number | null;
    views: number;
    hasPassword?: boolean; // Future proofing
    isBurnAfterReading: boolean;
}

export type PasteResult =
    | { status: "success"; content: string; remainingViews: number | null }
    | { status: "not_found" }
    | { status: "expired" }
    | { status: "burned" };


async function getNow(): Promise<Date> {
    const headersList = await headers();
    let now = new Date();
    if (process.env.TEST_MODE === "1") {
        const headerTime = headersList.get("x-test-now-ms");
        if (headerTime) {
            now = new Date(Number(headerTime));
        }
    }
    return now;
}

export async function getPasteMetadata(id: string): Promise<PasteMetadata | null> {
    // Relaxed ID validation to debug potential issues, allowing mongoose to validate
    if (!id || id.length < 10) return null;

    await connectDB();

    try {
        const now = await getNow();

        // Find paste without incrementing views
        const paste = await Paste.findOne({
            _id: id,
            // Still filter by expiration to not show metadata for dead pastes
            $or: [
                { expiresAt: null },
                { expiresAt: { $gt: now } },
            ]
        }).lean() as IPasteDocument | null;

        if (!paste) return null;

        // Check if it's already burned (views >= maxViews) (strict check for metadata)
        if (paste.maxViews !== null && paste.views >= paste.maxViews) {
            return null; // Treat as not found/burned
        }

        return {
            _id: paste._id.toString(),
            expiresAt: paste.expiresAt || null,
            maxViews: paste.maxViews || null,
            views: paste.views,
            isBurnAfterReading: paste.maxViews !== null
        };

    } catch (error) {
        console.error("Error fetching paste metadata:", error);
        return null;
    }
}

export async function consumePaste(id: string): Promise<PasteResult> {
    await connectDB();
    const now = await getNow();

    try {
        // Atomic check and increment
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
        ).lean() as IPasteDocument | null;

        if (!paste) {
            // Determine WHY it failed for better error returning? 
            // For now, simple 404
            return { status: "not_found" };
        }

        return {
            status: "success",
            content: paste.content,
            remainingViews: paste.maxViews ? paste.maxViews - paste.views : null
        };

    } catch (error) {
        console.error("Error consuming paste:", error);
        return { status: "not_found" };
    }
}
