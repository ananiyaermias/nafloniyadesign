import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export function FlyerDownload({ url, title }: { url: string; title: string }) {
  const [prepared, setPrepared] = useState<{ source: string; blobUrl: string } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let blobUrl: string | undefined;
    setFailed(false);
    async function prepare() {
      try {
        const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
        if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
          throw new Error("PDF unavailable");
        }
        const blob = await response.blob();
        if (controller.signal.aborted) return;
        blobUrl = URL.createObjectURL(blob);
        setPrepared({ source: url, blobUrl });
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void prepare();
    return () => {
      controller.abort();
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [url]);

  const ready = prepared?.source === url ? prepared.blobUrl : null;
  if (failed && !ready) {
    return <a href={url} target="_blank" rel="noopener noreferrer" className="btn-gold-solid">Open PDF <Download className="h-3.5 w-3.5" /></a>;
  }
  if (!ready) {
    return <button type="button" disabled className="btn-gold-solid opacity-60">Preparing PDF…</button>;
  }
  return (
    <a href={ready} download={`${title.replace(/\s+/g, "-").toLowerCase()}.pdf`} className="btn-gold-solid">
      Download PDF <Download className="h-3.5 w-3.5" />
    </a>
  );
}