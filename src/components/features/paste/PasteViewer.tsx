"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";


export function PasteViewer({ content }: { content: string }) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group">
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <Button size="sm" variant="secondary" onClick={copyToClipboard} className="text-xs py-1 h-8 shadow-lg backdrop-blur-sm bg-slate-900/80 hover:bg-black text-white">
                    {copied ? "Copied!" : "Copy Content"}
                </Button>
            </div>
            <div className="relative overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                <div className="absolute top-0 left-0 w-full h-8 bg-slate-100 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <pre className="p-6 pt-12 overflow-x-auto text-sm font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words min-h-[200px] leading-relaxed selection:bg-indigo-100 dark:selection:bg-indigo-900/50">
                    <code>{content}</code>
                </pre>
            </div>
        </div>
    );
}
