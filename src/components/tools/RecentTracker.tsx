"use client";

import { useEffect } from "react";
import { recordRecentTool } from "@/features/recents/service";

/**
 * Records a tool as recently used when its page is opened. Renders nothing.
 * The list is device-local by design and is explained as such in the UI.
 */
export function RecentTracker({ slug }: { slug: string }) {
  useEffect(() => {
    void recordRecentTool(slug);
  }, [slug]);
  return null;
}
