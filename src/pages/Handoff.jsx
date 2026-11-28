import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import HandoffStatusGrid from "@/components/handoff/HandoffStatusGrid";
import HandoffDownloadCard from "@/components/handoff/HandoffDownloadCard";
import { HANDOFF_SECTIONS, HANDOFF_STATUS, buildHandoffMarkdown } from "@/lib/handoff";
import { ArrowLeft, ClipboardCopy, Check, ShieldAlert } from "lucide-react";

export default function Handoff() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  async function copyBrief() {
    await navigator.clipboard.writeText(buildHandoffMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  if (user?.role !== "admin") {
    return (
      <div className="iabt-control-denied">
        <ShieldAlert />
        <h1>Owner access only</h1>
        <p>This handoff brief describes the app's architecture and access setup. Ask the app owner for a copy.</p>
        <Link to="/">Back to the dashboard</Link>
      </div>
    );
  }

  return (
    <div className="iabt-control-page">
      <header className="iabt-control-header">
        <div>
          <span className="iabt-eyebrow">Project handoff</span>
          <h1>IABT / JERICHO handoff brief</h1>
          <span>Everything a new developer or AI builder needs, verified against this app on 2026-11-28.</span>
        </div>
        <div>
          <Button variant="outline" onClick={copyBrief}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <ClipboardCopy className="mr-2 h-4 w-4" />}
            {copied ? "Copied" : "Copy brief"}
          </Button>
          <Link className="iabt-legal-back" to="/">
            <ArrowLeft /> Back to dashboard
          </Link>
        </div>
      </header>

      <main className="iabt-control-main">
        <HandoffStatusGrid items={HANDOFF_STATUS} />
        <HandoffDownloadCard />

        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {HANDOFF_SECTIONS.map((section) => (
            <section key={section.title} className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-base font-bold text-foreground">{section.title}</h2>
              {section.paragraph && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{section.paragraph}</p>
              )}
              {section.items && (
                <ul className="mt-3 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}