import PropTypes from 'prop-types';
import Button from '../ui/Button';
import { BsChatDotsFill } from 'react-icons/bs';
import { useChatbot } from '../../hooks/useChatbot';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

export function HeroSection({ className }) {
  const { open } = useChatbot();

  return (
    <section className={cn('relative min-h-screen overflow-hidden bg-primary', className)}>
      <div className="absolute inset-0">
        <img
          alt="Luxury home exterior"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=85"
        />
        <div className="absolute inset-0" style={{ backgroundColor: tokens.colors.overlay }} />
      </div>
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-textInverse">
        <h1
          className="max-w-4xl font-heading font-black leading-tight tracking-tight"
          style={{ fontSize: 'clamp(36px, 5vw, 68px)' }}
        >
          Find Your Dream Home in Dallas
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-[1.7] text-textInverse opacity-80">
          AI-powered property matching and white-glove guidance, available 24/7.
        </p>
        <div className="mt-14 flex flex-col gap-4 md:flex-row">
          <Button
            className="w-full border-textInverse bg-textInverse text-primary hover:bg-surfaceAlt md:w-auto"
            href="/properties"
            size="lg"
            variant="secondary"
          >
            Browse Properties
          </Button>
          <Button
            className="w-full text-textInverse hover:underline md:w-auto"
            icon={<BsChatDotsFill />}
            onClick={open}
            size="lg"
            variant="ghost"
          >
            Chat with AI Agent
          </Button>
        </div>
        <p className="mt-12 max-w-xl text-xs font-bold uppercase tracking-[0.05em] text-textInverse opacity-70">
          500+ properties sold · Trusted by 2,000+ families · 15 years experience
        </p>
      </div>
    </section>
  );
}

HeroSection.propTypes = {
  className: PropTypes.string,
};

export default HeroSection;
