import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import { cn } from '../../utils/cn';

const steps = [
  {
    title: 'Chat with Our AI',
    description: 'Tell us your dream lifestyle, budget, and non-negotiables in natural language.',
  },
  {
    title: 'See Matched Properties',
    description: 'Receive a curated portfolio aligned with your preferences instantly.',
  },
  {
    title: 'Book a Viewing',
    description: 'Schedule private tours with our agents in a single tap.',
  },
];

export function HowItWorks({ className }) {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleSteps((current) => (current.includes(index) ? current : [...current, index]));
          }
        });
      },
      { threshold: 0.4 },
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={cn('section-shell bg-surfaceAlt', className)}>
      <div className="container text-center">
        <SectionHeading
          align="center"
          eyebrow="The Process"
          subtitle="Three deliberate steps to move from curiosity to keys in hand."
          title="How It Works"
        />
        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div
            className="hidden md:block"
            style={{
              position: 'absolute',
              top: '32px',
              left: '33.3333%',
              right: '33.3333%',
              borderTop: '2px dashed rgba(196, 198, 210, 0.4)',
            }}
          />
          {steps.map((step, index) => (
            <div
              key={step.title}
              className={cn(
                'reveal-step space-y-6',
                visibleSteps.includes(index) && 'reveal-step--visible',
              )}
              data-index={index}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div
                className="mx-auto flex h-20 w-20 items-center justify-center"
                style={{ fontSize: '48px', fontWeight: 700, color: 'rgba(0, 51, 117, 0.2)' }}
              >
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="text-[18px] font-semibold">{step.title}</h3>
              <p className="text-base" style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

HowItWorks.propTypes = {
  className: PropTypes.string,
};

export default HowItWorks;
