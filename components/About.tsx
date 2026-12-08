import { T, Tr } from './Language';
import { pillars } from '@/data/content';
import FadeSection from './FadeSection';

export default function About() {
  return (
    <FadeSection
      id="about"
      className="py-24 sm:py-32 border-b border-line bg-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand mb-4">
            <T k="aboutTag" />
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight mb-5">
            <T k="aboutTitle" />
          </h2>
          <p className="text-base text-muted leading-relaxed">
            <T k="aboutDesc" />
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-14">
          {pillars.map((p) => (
            <div
              key={p.badge}
              className="editorial-card rounded-2xl bg-paper border border-line p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink ${p.tone} mb-4`}
                >
                  <Tr>{p.badge}</Tr>
                </span>
                <h3 className="text-xl font-bold text-ink mb-3">
                  <Tr>{p.title}</Tr>
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  <Tr>{p.text}</Tr>
                </p>
              </div>
              <ul className="space-y-2.5 pt-5 border-t border-line text-sm text-muted">
                {p.points.map((point) => (
                  <li key={point}>
                    &bull; <Tr>{point}</Tr>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-sand/65 border border-line p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-lg font-bold text-ink mb-1.5">
              <Tr>Curious by Nature. Practical in Execution.</Tr>
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              <Tr>
                I value clear accountability, structured problem-solving, mutual
                trust across cultures, and practical workflow automation over
                unnecessary complexity.
              </Tr>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Clear Communication',
              'Accountability',
              'Structured Execution',
            ].map((v) => (
              <span
                key={v}
                className="px-3 py-1.5 rounded-lg bg-white border border-line text-xs font-semibold text-ink"
              >
                <Tr>{v}</Tr>
              </span>
            ))}
          </div>
        </div>
      </div>
    </FadeSection>
  );
}
