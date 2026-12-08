"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { T } from "./Language";

export default function Portrait() {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);

  // Bắt cả trường hợp ảnh lỗi trước khi React kịp gắn onError
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <div className="shrink-0 self-start lg:mt-2">
      <a href={site.linkedin} target="_blank" rel="noopener noreferrer" title="View LinkedIn Profile">
        <div className="editorial-card w-44 sm:w-52 rounded-2xl bg-white border border-line p-2.5">
          <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-sand">
            {missing ? (
              <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-muted">BN</div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={ref}
                src={site.portrait}
                alt={`${site.name} (${site.fullName})`}
                className="w-full h-full object-cover object-center"
                onError={() => setMissing(true)}
              />
            )}
          </div>
          <div className="pt-2.5 px-1 flex flex-col items-center">
            <div className="text-xs font-bold text-ink leading-tight">{site.name}</div>
            <div className="text-[11px] font-medium text-muted leading-tight mt-0.5">
              <T k="portraitRole" />
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
