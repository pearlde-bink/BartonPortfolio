'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { content, dictionaries, type Lang, type TextKey } from '@/data/i18n';

const STORAGE_KEY = 'portfolio-lang';

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
}>({
  lang: 'en',
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setState] = useState<Lang>('en');

  // Đọc lựa chọn cũ sau khi trang tải, để HTML phía server luôn khớp
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ja' || saved === 'vi') setState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** Hiển thị một chuỗi theo ngôn ngữ đang chọn */
export function T({ k }: { k: TextKey }) {
  const { lang } = useContext(LanguageContext);
  return <>{dictionaries[lang][k]}</>;
}

/** Dịch một câu nội dung; chưa có bản dịch thì giữ tiếng Anh */
export function useTr() {
  const { lang } = useContext(LanguageContext);
  return (text: string) =>
    lang === 'en' ? text : (content[text]?.[lang] ?? text);
}

export function Tr({ children }: { children?: string }) {
  const tr = useTr();
  return <>{children ? tr(children) : null}</>;
}

/** Dịch một đoạn dài và tách thành nhiều <p> theo dòng trống */
export function Paras({ children }: { children: string }) {
  const tr = useTr();
  return (
    <>
      {tr(children)
        .split('\n\n')
        .map((text, i) => (
          <p key={i}>{text}</p>
        ))}
    </>
  );
}

export function LanguageSwitcher({ buttonClass }: { buttonClass: string }) {
  const { lang, setLang } = useContext(LanguageContext);
  return (
    <div
      className="inline-flex items-center rounded-lg bg-white border border-line p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language Switcher"
    >
      {(['en', 'ja', 'vi'] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`${buttonClass} rounded-md transition-colors cursor-pointer ${
            lang === code ? 'bg-ink text-white' : 'text-muted hover:text-ink'
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
