"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, Star, X } from "lucide-react";
import { searchTools, toolCategories, getTool, type ToolInfo } from "@/lib/tools";
import { getFavouriteIds, toggleFavourite } from "@/features/favourites/service";
import { getRecentToolIds } from "@/features/recents/service";

function ToolCard({
  tool,
  pinned,
  onTogglePin,
}: {
  tool: ToolInfo;
  pinned: boolean;
  onTogglePin: (slug: string) => void;
}) {
  const Icon = tool.icon;
  return (
    <div className="panel group relative p-5 transition-transform hover:-translate-y-1">
      <button
        type="button"
        onClick={() => onTogglePin(tool.slug)}
        aria-pressed={pinned}
        aria-label={pinned ? `Remove ${tool.title} from pinned tools` : `Pin ${tool.title} to the dashboard`}
        className="star-btn"
      >
        <Star size={18} aria-hidden="true" fill={pinned ? "currentColor" : "none"} />
      </button>
      <Link href={`/tools/${tool.slug}`} className="block focus-visible:outline-none">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 place-items-center rounded-xl"
          style={{ background: "color-mix(in srgb, var(--accent) 13%, transparent)", color: "var(--accent)" }}
        >
          <Icon size={21} />
        </span>
        <p className="mt-5 text-xs font-semibold" style={{ color: "var(--accent)" }}>
          {tool.category}
        </p>
        <h3 className="mt-1 text-lg font-bold group-focus-visible:underline">{tool.title}</h3>
        <p className="muted mt-2 text-sm leading-6">{tool.short}</p>
        <span className="sr-only">Open {tool.title}</span>
      </Link>
    </div>
  );
}

/**
 * The toolbox: pinned tools, recent tools and a searchable, grouped
 * directory. Favourites and recents are device-local.
 */
export function ToolBrowser() {
  const [query, setQuery] = useState("");
  const [favourites, setFavourites] = useState<string[] | null>(null);
  const [recents, setRecents] = useState<string[] | null>(null);

  useEffect(() => {
    void getFavouriteIds().then(setFavourites);
    void getRecentToolIds().then(setRecents);
  }, []);

  const togglePin = async (slug: string) => {
    const next = await toggleFavourite(slug);
    if (next) setFavourites(next);
  };

  const results = useMemo(() => searchTools(query), [query]);
  const searching = query.trim().length > 0;

  const pinnedTools = (favourites ?? [])
    .map((slug) => getTool(slug))
    .filter((tool): tool is ToolInfo => Boolean(tool));
  const recentTools = (recents ?? [])
    .map((slug) => getTool(slug))
    .filter((tool): tool is ToolInfo => Boolean(tool))
    .filter((tool) => !(favourites ?? []).includes(tool.slug));

  return (
    <section id="tools">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
            THE TOOLBOX
          </p>
          <h2 className="mt-1 text-2xl font-bold">What do you need today?</h2>
          <p className="muted mt-1">Useful tools for the little things that add up.</p>
        </div>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search tools</span>
          <Search className="muted absolute left-3 top-3" size={18} aria-hidden="true" />
          <input
            className="field pl-10"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tools…"
            type="search"
          />
        </label>
      </div>

      {searching ? (
        results.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                pinned={(favourites ?? []).includes(tool.slug)}
                onTogglePin={togglePin}
              />
            ))}
          </div>
        ) : (
          <div className="muted flex flex-col items-center gap-3 py-10 text-center">
            <p>No tools found. Try another search.</p>
            <button type="button" className="btn" onClick={() => setQuery("")}>
              <X size={16} aria-hidden="true" /> Clear search
            </button>
          </div>
        )
      ) : (
        <>
          {pinnedTools.length > 0 ? (
            <div className="mb-8">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide muted">Pinned tools</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pinnedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} pinned onTogglePin={togglePin} />
                ))}
              </div>
            </div>
          ) : null}

          {recentTools.length > 0 ? (
            <div className="mb-8">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide muted">
                Recently used <span className="normal-case">(saved on this device)</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {recentTools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link key={tool.slug} href={`/tools/${tool.slug}`} className="chip">
                      <Icon size={15} aria-hidden="true" />
                      {tool.title}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          {toolCategories.map((category) => {
            const categoryTools = results.filter((tool) => tool.category === category);
            if (categoryTools.length === 0) return null;
            return (
              <div key={category} className="mb-8">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide muted">{category}</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryTools.map((tool) => (
                    <ToolCard
                      key={tool.slug}
                      tool={tool}
                      pinned={(favourites ?? []).includes(tool.slug)}
                      onTogglePin={togglePin}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </>
      )}
    </section>
  );
}
