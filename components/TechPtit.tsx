'use client';

import { T, Tr } from './Language';
import { useState } from 'react';
import { caseReferences, solutions } from '@/data/content';
import FadeSection from './FadeSection';

const tabs = [
  { id: 'cases', label: 'Case References', items: caseReferences },
  { id: 'solutions', label: 'AI & Tech Solutions', items: solutions },
];

const tools = [
  'LinkedIn Sales Nav',
  'Apollo',
  'Crunchbase',
  'Tracxn',
  'Generative AI',
];
const skills = [
  'Software Fundamentals',
  'Web & Blockchain Exposure',
  'RAG & AI Workflows',
  'Technical Scoping',
];
const languages = [
  { name: 'English', level: 'Advanced — C1' },
  { name: 'Japanese', level: 'Upper Beginner' },
  { name: 'Korean', level: 'Beginner' },
];

export default function TechPtit() {
  const [view, setView] = useState('cases');
  const current = tabs.find((t) => t.id === view) ?? tabs[0];

  return (
    <FadeSection
      id="tech-ptit"
      className="py-24 sm:py-32 border-b border-line bg-paper"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-mist mb-4">
            <T k="techTag" />
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
            <T k="techTitle" />
          </h2>
          <p className="text-base text-muted leading-relaxed">
            <Tr>
              My academic training in Information Technology gives me a
              practical grasp of software concepts, system workflows, and
              technical terminology when working alongside engineers and product
              leads.
            </Tr>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-line p-7 sm:p-9 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sage mb-3">
                <Tr>Education &bull; 2021 – 2025</Tr>
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink mb-1.5">
                <Tr>
                  Posts and Telecommunications Institute of Technology (PTIT)
                </Tr>
              </h3>
              <p className="text-sm font-semibold text-muted mb-4">
                <Tr>
                  Bachelor of Engineering in Information Technology &bull; GPA:
                  3.07 / 4.0
                </Tr>
              </p>
              <p className="text-sm text-muted leading-relaxed mb-5">
                <Tr>
                  Built a structured foundation in software development,
                  programming concepts, and technical problem-solving at PTIT,
                  reinforced by foundational web and blockchain work at Bytesoft
                  and internal AI knowledge tooling at SotaTek.
                </Tr>
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-lg bg-paper border border-line text-xs font-semibold text-ink"
                  >
                    <Tr>{s}</Tr>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-paper rounded-xl border border-line p-5 space-y-3">
              <div className="text-xs font-bold text-ink uppercase tracking-wide">
                <Tr>Practical Value</Tr>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                <Tr>
                  Helps bridge commercial expectations and engineering realities
                  without losing technical nuance.
                </Tr>
              </p>
              <p className="text-sm text-muted leading-relaxed">
                <Tr>
                  Enables practical use of AI assistants and internal chatbots
                  to speed up research and preparation.
                </Tr>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-line p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink">
                <Tr>Enterprise Case References &amp; Solution Familiarity</Tr>
              </h3>
              <p className="text-sm text-muted mt-1">
                <Tr>
                  Case studies and technology solutions navigated during client
                  discovery and solution research at SotaTek.
                </Tr>
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-paper p-1 border border-line self-start no-print">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={view === t.id}
                  onClick={() => setView(t.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    view === t.id
                      ? 'bg-ink text-white'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Tr>{t.label}</Tr>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-7">
            {current.items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-paper border border-line p-5"
              >
                <span
                  className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold text-ink ${item.tone} mb-2`}
                >
                  <Tr>{item.title}</Tr>
                </span>
                <p className="text-sm text-muted leading-relaxed">
                  <Tr>{item.text}</Tr>
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted mt-6">
            <Tr>
              Note: These examples reflect solutions and case studies I became
              familiar with through organizational work rather than projects I
              independently built or owned.
            </Tr>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-10">
          <div className="bg-white rounded-2xl border border-line p-7">
            <h3 className="text-base font-bold text-ink mb-4">
              <Tr>Core Capabilities &amp; Tools</Tr>
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-4">
              <Tr>
                Project coordination, cross-functional alignment, international
                client &amp; account management, contract/proposal support,
                market &amp; ICP research, AI workflow optimization.
              </Tr>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {tools.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-paper border border-line text-xs font-medium text-ink"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-line p-7">
            <h3 className="text-base font-bold text-ink mb-4">
              <Tr>Languages</Tr>
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              {languages.map((l, i) => (
                <li
                  key={l.name}
                  className={`flex items-center justify-between ${i < languages.length - 1 ? 'pb-2.5 border-b border-line' : ''}`}
                >
                  <span className="font-semibold text-ink">
                    <Tr>{l.name}</Tr>
                  </span>
                  <span>
                    <Tr>{l.level}</Tr>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-line p-7">
            <h3 className="text-base font-bold text-ink mb-4">
              <Tr>Target Roles &amp; Environments</Tr>
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-4">
              <Tr>
                Seeking international and Japanese companies for roles in
                Business Operations, Project Coordination, PMO, International
                Account Management, Client Success, and Implementation
                Coordination.
              </Tr>
            </p>
            <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand">
              <Tr>English-Speaking &amp; Global Teams</Tr>
            </span>
          </div>
        </div>
      </div>
    </FadeSection>
  );
}
