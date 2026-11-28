import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { buildHandoffMarkdown } from "@/lib/handoff";
import { downloadSourceArchive } from "@/lib/sourceArchive";
import { Download, FileText, Loader2, AlertCircle } from "lucide-react";

export default function HandoffDownloadCard() {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function run(kind) {
    setBusy(kind);
    setError("");
    try {
      if (kind === "brief") {
        const blob = new Blob([buildHandoffMarkdown()], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "IABT_Base44_Handoff.md";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      } else {
        await downloadSourceArchive();
      }
    } catch (err) {
      setError(err?.message || "The download could not be prepared.");
    } finally {
      setBusy("");
    }
  }

  return (
    <section className="mt-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <strong className="block text-sm">Take it with you</strong>
          <p className="mt-1 text-xs text-muted-foreground">
            Both files download straight to your device. No link to copy, nothing that expires.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => run("brief")} disabled={Boolean(busy)}>
            {busy === "brief" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
            Handoff brief (.md)
          </Button>
          <Button onClick={() => run("zip")} disabled={Boolean(busy)}>
            {busy === "zip" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            Source code (.zip)
          </Button>
        </div>
      </div>
      {error && (
        <p className="mt-3 flex items-center gap-2 text-xs text-destructive">
          <AlertCircle className="h-4 w-4" /> {error}
        </p>
      )}
    </section>
  );
}