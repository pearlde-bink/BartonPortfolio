'use client';

import { T, Tr } from './Language';
import Link from 'next/link';
import { projectCards } from '@/data/content';
import { saveScroll } from '@/lib/scroll';
import FadeSection from './FadeSection';

type Card = (typeof projectCards)[number];

function CardImage({ card, opacity }: { card: Card; opacity: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={card.image}
      alt={card.alt}
      loading="lazy"
      className={`absolute inset-0 w-full h-full object-cover ${opacity} group-hover:scale-105 transition-transform duration-500`}
      onError={(e) => (e.currentTarget.style.display = 'none')}
    />
  );
}

export default function Projects() {
  return (
    <FadeSection
      id="projects"
      className="py-24 sm:py-32 border-b border-line bg-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand mb-4">
            <T k="projTag" />
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
            <T k="projTitle" />
          </h2>
          <p className="text-base text-muted leading-relaxed">
            <Tr>
              {
                'Idle Game and Fragrance Brand are highlighted below as featured case studies, alongside Fintech Company, TCG Data & Portfolio Platform, Tourism & Social Travel Platform, Solana Ecosystem Partnership, and Web3 Cybersecurity Expansion. Select any project to open its dedicated subpage.'
              }
            </Tr>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {projectCards
            .filter((c) => c.featured)
            .map((card) => (
              <Link
                key={card.slug}
                href={`/projects/${card.slug}`}
                onClick={saveScroll}
                className="editorial-card group relative overflow-hidden rounded-2xl border border-line bg-white flex flex-col justify-between min-h-[340px]"
              >
                <CardImage card={card} opacity="opacity-25" />
                <div className="relative z-10 p-7 sm:p-9 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <span
                        className={`px-3 py-1 rounded-md text-xs font-semibold text-ink ${card.tone}`}
                      >
                        <Tr>{card.badge}</Tr>
                      </span>
                      <span className="px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand">
                        <Tr>{card.value}</Tr>
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-ink mb-1.5">
                      <Tr>{card.title}</Tr>
                    </h3>
                    <p className="text-sm font-semibold text-muted mb-4">
                      <Tr>{card.subtitle}</Tr>
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                      <Tr>{card.text}</Tr>
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-line flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted">
                      <Tr>{card.footer}</Tr>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-accentBtn group-hover:bg-accentHover transition-colors">
                      <span>
                        <Tr>Open Project Page</Tr>
                      </span>
                      <span>&rarr;</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectCards
            .filter((c) => !c.featured)
            .map((card) => (
              <Link
                key={card.slug}
                href={`/projects/${card.slug}`}
                onClick={saveScroll}
                className="editorial-card group relative overflow-hidden rounded-2xl border border-line bg-paper flex flex-col justify-between min-h-[250px]"
              >
                <CardImage card={card} opacity="opacity-15" />
                <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold text-ink ${card.tone}`}
                      >
                        <Tr>{card.badge}</Tr>
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-ink mb-2">
                      <Tr>{card.title}</Tr>
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      <Tr>{card.text}</Tr>
                    </p>
                  </div>
                  <div className="pt-4 mt-5 border-t border-line flex items-center justify-between text-xs font-semibold text-ink">
                    <span>
                      <Tr>Project Subpage</Tr>
                    </span>
                    <span>
                      <Tr>View &rarr;</Tr>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </FadeSection>
  );
}
