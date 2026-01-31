import { notFound } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/common/Card";
import { PasteViewer } from "@/components/features/paste/PasteViewer";
import { PasteLock } from "@/components/features/paste/PasteLock";
import { getPasteMetadata, consumePaste } from "@/lib/paste";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PastePage({ params }: PageProps) {
  const { id } = await params;

  // 1. Fetch Metadata (Does not increment views)
  const meta = await getPasteMetadata(id);

  if (!meta) {
    // Debugging hint in development or logs
    console.warn(`[PastePage] Paste not found or invalid ID: ${id}`);
    notFound();
  }

  // 2. Logic: 
  // If it's "Burn After Reading" (maxViews is set), show Lock Screen.
  // If it's Unlimited, show Content immediately (auto-consume).

  let content: string | null = null;
  let showLock = meta.isBurnAfterReading;

  if (!showLock) {
    // Unlimited views: Consume immediately
    const result = await consumePaste(id);
    if (result.status === "success" && "content" in result) {
      content = result.content;
    } else {
      // Should not happen if metadata existed, but handle race condition
      notFound();
    }
  }

  return (
    <main className="container mx-auto max-w-4xl px-4 py-12">

      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors"
        >
          <div className="p-1 rounded-md bg-slate-800/50 group-hover:bg-indigo-500/20 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          Back to Home
        </Link>


        <div className="flex gap-2">
          {meta.expiresAt && (
            <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2" />
              Expires: {new Date(meta.expiresAt).toLocaleString()}
            </span>
          )}
          {!showLock && meta.maxViews !== null && (
            // Should only happen if we auto-consumed a limited paste (unlikely with current logic)
            // or if we later support numeric limits clearly
            <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
              {meta.views + 1} / {meta.maxViews} views
            </span>
          )}
        </div>
      </div>

      {showLock ? (
        <PasteLock id={meta._id} maxViews={meta.maxViews} views={meta.views} />
      ) : (
        <Card className="overflow-hidden border border-slate-700/50 bg-slate-900/60 backdrop-blur-md shadow-2xl ring-1 ring-white/5 p-0 rounded-2xl">

          <div className="border-b border-slate-700/50 bg-slate-950/30 px-4 py-3 flex items-center justify-between">
            <div className="flex space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80 border border-red-600/20" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80 border border-amber-600/20" />
              <div className="h-3 w-3 rounded-full bg-green-500/80 border border-green-600/20" />
            </div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
              Read Only
            </div>
          </div>

          <PasteViewer content={content || ""} />
        </Card>
      )}

      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500">
          This paste uses a one-time link mechanism or expiration timer.
          <br />Once specific limits are reached, it will be permanently deleted.
        </p>
      </div>
    </main>
  );
}
