"use server";

import { consumePaste } from "@/lib/paste";

export async function revealPaste(id: string) {
    try {
        const result = await consumePaste(id);
        return result;
    } catch (error) {
        console.error("Action error:", error);
        return { status: "error", message: "Failed to reveal paste" };
    }
}
