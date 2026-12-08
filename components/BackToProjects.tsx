'use client';

import { Tr } from './Language';
import { useRouter } from 'next/navigation';
import { requestRestore } from '@/lib/scroll';

export default function BackToProjects() {
  const router = useRouter();

  const back = () => {
    if (requestRestore()) router.push('/', { scroll: false });
    else router.push('/#projects');
  };

  return (
    <button
      type="button"
      onClick={back}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-ink hover:bg-slate-800 transition-colors cursor-pointer"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
      <span>
        <Tr>Back to Projects</Tr>
      </span>
    </button>
  );
}
