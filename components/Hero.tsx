import { T, Tr } from './Language';
import Portrait from './Portrait';
import { metrics } from '@/data/content';

export default function Hero() {
  return (
    <section
      id="top"
      className="pt-20 pb-24 sm:pt-28 sm:pb-32 border-b border-line bg-paper"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand border border-line text-xs font-semibold text-muted mb-7">
              <span>
                <T k="heroLoc" />
              </span>
              <span>&bull;</span>
              <span>
                <T k="heroFocus" />
              </span>
              <span>&bull;</span>
              <span>
                <T k="heroLang" />
              </span>
            </div>

            <p className="text-sm font-bold tracking-wide text-muted uppercase mb-3">
              Barton Nguyen (Nguyen Ngoc Tuan Binh)
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-bold text-ink leading-[1.15] tracking-tight mb-6">
              <T k="heroTitle" />
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl mb-10">
              <T k="heroDesc" />
            </p>

            <div className="flex flex-wrap items-center gap-3.5 no-print">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-accentBtn hover:bg-accentHover transition-colors"
              >
                <T k="heroCtaPrimary" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-ink bg-white border border-line hover:bg-sand/70 transition-colors"
              >
                <T k="heroCtaSecondary" />
              </a>
            </div>
          </div>

          <Portrait />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16 pt-12 border-t border-line">
          {metrics.map((m) => (
            <div
              key={m.badge}
              className="editorial-card bg-white rounded-2xl p-6 border border-line"
            >
              <span
                className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold text-ink ${m.tone} mb-3`}
              >
                <Tr>{m.badge}</Tr>
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-ink mb-1.5">
                <Tr>{m.value}</Tr>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                <Tr>{m.text}</Tr>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
