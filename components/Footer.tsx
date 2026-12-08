import { T, Tr } from './Language';
import Link from 'next/link';
import { contacts, site } from '@/data/site';
import { CopyEmailButton } from './CopyEmail';

export default function Footer() {
  return (
    <footer id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-line">
          <div>
            <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold text-ink bg-sand mb-3">
              <T k="contactTag" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              <T k="contactTitle" />
            </h2>
            <p className="text-sm text-muted mt-1.5">
              {site.fullName} &bull; <Tr>Hanoi, Vietnam</Tr> &bull; {site.email}
            </p>
          </div>
          <CopyEmailButton className="self-start md:self-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-accentBtn hover:bg-accentHover transition-colors cursor-pointer no-print">
            <Tr>Copy Email Address</Tr>
          </CopyEmailButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-10">
          {contacts.map((c) => (
            <a
              key={c.badge}
              href={c.href}
              {...(c.href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="editorial-card rounded-xl bg-paper border border-line p-5 flex flex-col justify-between"
            >
              <span
                className={`inline-block self-start px-2.5 py-0.5 rounded text-xs font-semibold text-ink ${c.tone} mb-3`}
              >
                {c.badge}
              </span>
              <div>
                <div className="text-sm font-bold text-ink">
                  <Tr>{c.title}</Tr>
                </div>
                <div className="text-xs text-muted truncate mt-1">
                  {c.detail}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <span>
            &copy; 2026 {site.name} ({site.fullName})
          </span>
          <Link href="/#top" className="font-semibold text-ink hover:underline">
            <Tr>Back to Top</Tr>
          </Link>
        </div>
      </div>
    </footer>
  );
}
