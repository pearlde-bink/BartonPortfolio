import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import TechPtit from '@/components/TechPtit';
import RestoreScroll from '@/components/RestoreScroll';
import LegacyHashRedirect from '@/components/LegacyHashRedirect';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <TechPtit />
      <RestoreScroll />
      <LegacyHashRedirect />
    </main>
  );
}
