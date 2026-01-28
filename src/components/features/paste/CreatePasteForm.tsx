"use client";



import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Input, Textarea } from "@/components/common/Input";
import { motion, AnimatePresence } from "framer-motion";

interface CreatePasteState {
    content: string;
    ttl: string;
    maxViews: string;
}

interface CreatePasteResponse {
    url: string;
    id: string;
    error?: string;
}

export function CreatePasteForm() {
    const [formState, setFormState] = useState<CreatePasteState>({
        content: "",
        ttl: "",
        maxViews: "",
    });

    const [url, setUrl] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);


    const handleInputChange = (field: keyof CreatePasteState, value: string) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
    };


    async function handleCreatePaste() {

        if (!formState.content.trim()) {
            setError("Please enter some content to share.");
            return;
        }


        setError("");
        setUrl("");
        setIsLoading(true);

        try {
            const payload: Record<string, any> = { content: formState.content };


            if (formState.ttl) payload.ttl_seconds = parseInt(formState.ttl, 10);
            if (formState.maxViews) payload.max_views = parseInt(formState.maxViews, 10);

            const res = await fetch("/api/pastes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data: CreatePasteResponse = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to create paste");
            }

            setUrl(data.url);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    const resetForm = () => {
        setUrl("");
        setFormState({ content: "", ttl: "", maxViews: "" });
        setError("");
    };

    return (
        <AnimatePresence mode="wait">
            {!url ? (
                <motion.div
                    key="form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 p-1"
                >
                    {/* Content Area */}
                    <div className="relative group">
                        <Textarea
                            label="Code Content"
                            className="font-mono text-sm h-60 w-full resize-none leading-relaxed bg-[#111] border-[#333] focus:border-gray-500 transition-colors"
                            placeholder="// Paste your code here..."
                            value={formState.content}
                            onChange={(e) => handleInputChange("content", e.target.value)}
                            error={error}
                        />
                    </div>

                    <div className="h-px w-full bg-[#222]" />

                    {/* Options Grid */}
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1">
                            <Input
                                label="Expiration (Seconds)"
                                type="number"
                                placeholder="3600"
                                value={formState.ttl}
                                onChange={(e) => handleInputChange("ttl", e.target.value)}
                                min="1"
                                icon={
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                }
                                className="bg-[#111] border-[#333] focus:border-gray-500"
                            />
                        </div>
                        <div className="space-y-1">
                            <Input
                                label="Burn After Visits"
                                type="number"
                                placeholder="1"
                                value={formState.maxViews}
                                onChange={(e) => handleInputChange("maxViews", e.target.value)}
                                min="1"
                                icon={
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                }
                                className="bg-[#111] border-[#333] focus:border-gray-500"
                            />
                        </div>
                    </div>

                    {/* Submit Action */}
                    <div className="pt-6">
                        <Button
                            onClick={handleCreatePaste}
                            isLoading={isLoading}
                            size="lg"
                            variant="ghost"
                            className="w-full h-12 text-sm font-bold bg-white hover:bg-[#d4d4d4] text-black border-0 rounded-lg transition-all active:scale-[0.98]"
                        >
                            Create Paste
                        </Button>
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="text-center py-10 px-6 space-y-6 flex flex-col items-center"
                >
                    {/* Success Icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="h-12 w-12 rounded-full bg-green-900/20 text-green-500 flex items-center justify-center border border-green-900/50"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </motion.div>

                    <div className="space-y-1">
                        <h2 className="text-xl font-medium text-white">Link Ready</h2>
                        <p className="text-sm text-gray-500">The link will expire automatically.</p>
                    </div>

                    {/* Copy Link Input */}
                    <div className="w-full flex items-center gap-2 p-1.5 bg-black rounded-lg border border-[#333]">
                        <input
                            readOnly
                            value={url}
                            className="flex-1 bg-transparent border-none px-2 text-xs text-gray-300 focus:outline-none font-mono"
                        />
                        <Button
                            onClick={handleCopy}
                            size="sm"
                            className="bg-[#222] hover:bg-[#333] text-white shrink-0 h-7 px-3 rounded-md text-xs font-medium border border-[#333] transition-colors"
                        >
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </div>

                    <div className="pt-2">
                        <button
                            onClick={resetForm}
                            className="text-xs text-gray-600 hover:text-white transition-colors"
                        >
                            Create New
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
