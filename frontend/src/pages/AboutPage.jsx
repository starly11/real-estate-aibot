import PageWrapper from '../components/layout/PageWrapper';
import AgentProfile from '../components/sections/AgentProfile';
import WhyDifferent from '../components/sections/WhyDifferent';
import StatsBar from '../components/sections/StatsBar';
import CtaBanner from '../components/sections/CtaBanner';
import SectionHeading from '../components/ui/SectionHeading';
import { tokens } from '../tokens/design-tokens';

export function AboutPage() {
  return (
    <PageWrapper>
      <section className="about-hero relative overflow-hidden bg-primary">
        <img
          alt="Prestige Realty headquarters"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=85"
        />
        <div className="absolute inset-0" style={{ backgroundColor: tokens.colors.overlay }} />
        <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-textInverse">
          <SectionHeading
            align="center"
            as="h1"
            eyebrowClassName="text-textInverse opacity-70"
            subtitleClassName="text-textInverse opacity-80"
            titleClassName="text-textInverse"
            eyebrow="About Us"
            subtitle="For over 15 years we have curated exceptional living experiences for discerning clients."
            title="Your Trusted Real Estate Partner"
          />
        </div>
      </section>
      <AgentProfile />
      <WhyDifferent />
      <StatsBar />
      <CtaBanner />
    </PageWrapper>
  );
}

export default AboutPage;
