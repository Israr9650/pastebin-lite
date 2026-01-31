"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/common/Button";
import { revealPaste } from "@/app/actions";
import { PasteViewer } from "./PasteViewer";

interface PasteLockProps {
    id: string;
    maxViews: number | null;
    views: number;
}

export function PasteLock({ id, maxViews, views }: PasteLockProps) {
    const [isRevealed, setIsRevealed] = useState(false);
    const [content, setContent] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [remainingViews, setRemainingViews] = useState<number | null>(
        maxViews ? maxViews - views : null
    );

    const handleReveal = async () => {
        setIsLoading(true);
        setError("");

        try {
            const result = await revealPaste(id);

            if (result.status === "success" && "content" in result) {
                setContent(result.content);
                if (result.remainingViews !== null) {
                    setRemainingViews(result.remainingViews);
                }
                setIsRevealed(true);
            } else {
                setError("Paste is no longer available (it may have been viewed or expired).");
            }
        } catch {
            setError("An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isRevealed) {
        return (
            <div className="space-y-4">
                {remainingViews !== null && (
                    <div className="flex justify-center">
                        <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm animate-fade-in">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                            {remainingViews} views left
                        </span>
                    </div>
                )}
                <PasteViewer content={content} />
            </div>
        );
    }

    return (
        <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/60 p-8 md:p-12 text-center backdrop-blur-md shadow-2xl">
            <AnimatePresence>
                {error ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 mb-4 bg-red-900/20 p-4 rounded-lg border border-red-900/50"
                    >
                        {error}
                    </motion.div>
                ) : (
                    <div className="space-y-6">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 ring-1 ring-amber-500/30">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xl font-bold text-white">Restricted Access</h2>
                            <p className="text-slate-400 max-w-sm mx-auto text-sm">
                                This paste has a view limit. Revealing it will consume one view.
                                {maxViews && (
                                    <span className="block mt-2 text-amber-400 font-mono text-xs">
                                        {remainingViews} views remaining
                                    </span>
                                )}
                            </p>
                        </div>

                        <div className="pt-2">
                            <Button
                                onClick={handleReveal}
                                isLoading={isLoading}
                                size="lg"
                                className="w-full md:w-auto min-w-[200px] bg-indigo-600 hover:bg-indigo-500 text-white border-0"
                            >
                                Click to Reveal
                            </Button>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
