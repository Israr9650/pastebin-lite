import { notFound } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";
import { Card } from "@/components/common/Card";
import { PasteViewer } from "@/components/features/paste/PasteViewer";

interface PasteData {
  content: string;
  expires_at: string | null;
  remaining_views: number | null;
}


async function fetchPaste(id: string): Promise<PasteData | null> {
  const headersList = await headers();
  const testTime = headersList.get("x-test-now-ms");

  const fetchHeaders: HeadersInit = {};
  if (testTime) {
    fetchHeaders["x-test-now-ms"] = testTime;
  }


  const host = headersList.get("host");
  const protocol = host?.includes("localhost") ? "http" : "https";
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`;

  try {
    const res = await fetch(`${baseURL}/api/pastes/${id}`, {
      cache: "no-store", // Ensure we always get fresh data (important for views/TTL)
      headers: fetchHeaders,
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`[PastePage] Error fetching paste ${id}:`, error);
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PastePage({ params }: PageProps) {
  const { id } = await params;
  const paste = await fetchPaste(id);

  if (!paste) notFound();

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
          {paste.expires_at && (
            <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2" />
              Expires: {new Date(paste.expires_at).toLocaleString()}
            </span>
          )}
          {paste.remaining_views !== null && (
            <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
              {paste.remaining_views} views left
            </span>
          )}
        </div>
      </div>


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

        <PasteViewer content={paste.content} />
      </Card>

      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500">
          This paste uses a one-time link mechanism or expiration timer.
          <br />Once specific limits are reached, it will be permanently deleted.
        </p>
      </div>
    </main>
  );
}
