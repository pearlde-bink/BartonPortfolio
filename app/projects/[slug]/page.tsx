import { Tr } from '@/components/Language';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import BackToProjects from '@/components/BackToProjects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? {
        title: `${project.title} — Barton Nguyen`,
        description: project.summary,
      }
    : {};
}

const navButton =
  'px-3.5 py-2 rounded-lg text-xs font-semibold text-ink bg-paper border border-line hover:bg-sand transition-colors';

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="min-h-screen bg-paper pb-28">
      <div className="bg-white border-b border-line sticky top-16 z-30 no-print">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <BackToProjects />
          <div className="flex items-center gap-2.5">
            <Link href={`/projects/${prev.slug}`} className={navButton}>
              <Tr>Previous Project</Tr>
            </Link>
            <Link href={`/projects/${next.slug}`} className={navButton}>
              <Tr>Next Project</Tr>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-b border-line bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} background`}
          className="w-full h-56 sm:h-72 object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/55 via-paper/85 to-paper" />

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 -mt-36 sm:-mt-44 pb-12 pt-4">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3 py-1 rounded-md text-xs font-semibold text-ink bg-mist border border-line">
              <Tr>{project.domain}</Tr>
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand border border-line">
              <Tr>{project.scale}</Tr>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-muted max-w-3xl leading-relaxed">
            <Tr>{project.summary}</Tr>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-line">
            {[
              { label: 'Role', value: project.role },
              { label: 'Market & Context', value: project.context },
              { label: 'Primary Focus', value: project.focus },
            ].map((fact) => (
              <div
                key={fact.label}
                className="bg-white/90 rounded-xl p-4 border border-line"
              >
                <div className="text-xs font-semibold text-muted mb-1">
                  <Tr>{fact.label}</Tr>
                </div>
                <div className="text-sm font-bold text-ink">
                  <Tr>{fact.value}</Tr>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-7">
            <div className="bg-white rounded-2xl border border-line p-7 sm:p-8">
              <h2 className="text-lg font-bold text-ink mb-3">
                <Tr>Overview &amp; Context</Tr>
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                <Tr>{project.overview}</Tr>
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-line p-7 sm:p-8">
              <h2 className="text-lg font-bold text-ink mb-4">
                <Tr>Key Responsibilities &amp; Execution</Tr>
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-ink mt-2 shrink-0" />
                    <span>
                      <Tr>{item}</Tr>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-line p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-lg font-bold text-ink">
                  <Tr>Outcomes &amp; Additional Notes</Tr>
                </h2>
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold text-ink bg-sage border border-line">
                  <Tr>Ready for Expansion</Tr>
                </span>
              </div>
              <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                <Tr>{project.outcomes}</Tr>
              </p>
              <div className="rounded-xl bg-sand/70 border border-line p-4 text-sm text-muted leading-relaxed">
                <Tr>
                  Detailed project metrics, deliverables, architecture notes,
                  and additional updates can be added directly into this section
                  as your project archive grows.
                </Tr>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-line p-6">
              <h3 className="text-sm font-bold text-ink mb-3">
                <Tr>Focus Areas</Tr>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-paper border border-line text-xs font-semibold text-ink"
                  >
                    <Tr>{tag}</Tr>
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-line p-6">
              <h3 className="text-sm font-bold text-ink mb-3">
                <Tr>All Selected Projects</Tr>
              </h3>
              <div className="space-y-1.5">
                {projects.map((item) => {
                  const active = item.slug === slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/projects/${item.slug}`}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                        active
                          ? 'bg-ink text-white'
                          : 'text-muted hover:text-ink hover:bg-paper'
                      }`}
                    >
                      <span>{item.title}</span>
                      <span>{active ? <Tr>Viewing</Tr> : '→'}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
