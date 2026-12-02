"use client";

import { initLivePreview, livePreviewEnabled } from "@/lib/contentstack";
import { useEffect } from "react";

export function ContentstackLivePreview() {
  useEffect(() => {
    if (livePreviewEnabled) initLivePreview();
  }, []);
  return null;
}
