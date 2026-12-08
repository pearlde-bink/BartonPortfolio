"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setPct(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] bg-line/60 z-50 no-print">
      <div className="h-full bg-ink transition-all duration-150 ease-out" style={{ width: `${pct}%` }} />
    </div>
  );
}
