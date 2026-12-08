'use client';

import { T, Tr, useTr } from './Language';
import { useState } from 'react';
import { experiences } from '@/data/content';
import FadeSection from './FadeSection';

const filters = [
  { id: 'all', label: 'All Areas' },
  { id: 'project', label: 'Project & Client' },
  { id: 'commercial', label: 'Commercial & Ops' },
  { id: 'tech', label: 'Tech & AI' },
];

// Chuyển **chữ** thành <strong>
function rich(text: string) {
  return text
    .split('**')
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export default function Experience() {
  const tr = useTr();
  const [filter, setFilter] = useState('all');

  return (
    <FadeSection
      id="experience"
      className="py-24 sm:py-32 border-b border-line bg-paper"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-mist mb-4">
              <T k="expTag" />
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight mb-3">
              <T k="expTitle" />
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              <Tr>
                Select a track below to highlight relevant workstreams across
                SotaTek, AHT Tech, and Bytesoft.
              </Tr>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                  filter === f.id
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-ink border-line hover:bg-sand'
                }`}
              >
                {tr(f.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((job) => (
            <article
              key={job.company}
              className="bg-white rounded-2xl border border-line p-7 sm:p-9"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-line">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-ink">
                      {job.company}
                    </h3>
                    {job.note && (
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-xs font-semibold text-ink ${job.note.tone}`}
                      >
                        {tr(job.note.text)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-muted mt-1">
                    {tr(job.role)}
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-ink bg-sand border border-line self-start sm:self-center">
                  {tr(job.period)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
                {job.items.map((item) => {
                  const match = filter === 'all' || item.areas.includes(filter);
                  const highlight = match && filter !== 'all';
                  return (
                    <div
                      key={item.title}
                      className={`rounded-xl border border-line p-5 transition-all ${highlight ? 'bg-sand/50' : 'bg-paper'} ${
                        match ? '' : 'opacity-40'
                      }`}
                    >
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-ink ${item.tone} mb-2.5`}
                      >
                        {tr(item.title)}
                      </span>
                      <p className="text-sm text-muted leading-relaxed">
                        {rich(tr(item.body))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </FadeSection>
  );
}
