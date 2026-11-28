import React from "react";

export default function HandoffStatusGrid({ items }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <article key={item.label} className="rounded-2xl border border-border bg-card p-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{item.label}</span>
          <strong className="mt-2 block text-sm leading-snug text-foreground">{item.value}</strong>
        </article>
      ))}
    </section>
  );
}