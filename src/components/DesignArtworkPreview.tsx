"use client";

import { useState } from "react";
import type { DesignWorkItem } from "@/data/designs";

interface DesignArtworkPreviewProps {
  work: DesignWorkItem;
  mode?: "card" | "lightbox";
}

export function DesignArtworkPreview({
  work,
  mode = "card",
}: DesignArtworkPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div
        className={`relative w-full overflow-hidden ${
          mode === "lightbox"
            ? "flex items-center justify-center bg-[#E3FDFD] dark:bg-[#040D15] p-3 sm:p-5"
            : "bg-[#E3FDFD] dark:bg-[#07131E]"
        }`}
      >
        <img
          src={encodeURI(work.image)}
          alt={`${work.category} - ${work.title}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={
            mode === "lightbox"
              ? "max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-md"
              : "block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          }
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[220px] w-full flex-col items-center justify-center bg-[#CBF1F5] p-6 text-center text-[#0F172A]">
      <span className="font-mono text-[10px] uppercase tracking-wider text-[#134E4A]">
        {work.category}
      </span>
      <p className="mt-2 font-display text-xl">{work.title}</p>
      <p className="mt-1 font-mono text-[10px] text-[#334155]">{work.image}</p>
    </div>
  );
}
