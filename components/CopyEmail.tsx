'use client';

import { useTr } from './Language';
import { createContext, useContext, useRef, useState } from 'react';
import { site } from '@/data/site';

const CopyContext = createContext<() => void>(() => {});

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Dự phòng cho trình duyệt cũ hoặc trang không chạy HTTPS
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function CopyEmailProvider({ children }: { children: React.ReactNode }) {
  const tr = useTr();
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    if (!(await writeClipboard(site.email))) return;
    setVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 2800);
  };

  return (
    <CopyContext.Provider value={copy}>
      {children}
      <div
        role="status"
        className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 pointer-events-none no-print ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <div className="bg-ink text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold">
          {tr('Copied {email} to clipboard').replace('{email}', site.email)}
        </div>
      </div>
    </CopyContext.Provider>
  );
}

export function CopyEmailButton({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const copy = useContext(CopyContext);
  return (
    <button type="button" onClick={copy} className={className}>
      {children}
    </button>
  );
}
