import PropTypes from 'prop-types';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

export function TestimonialsSection({ testimonials, className }) {
  return (
    <section className={cn('section-shell bg-background', className)}>
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Testimonials" title="Trusted by the most discerning homeowners" />
          <div className="mb-4 text-xs font-bold uppercase tracking-[0.05em] text-primary">★★★★★</div>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="border-l-4 border-primary bg-surfaceAlt transition duration-300 hover:bg-primary/5"
              padding="p-8"
              shadow={false}
            >
              <div className="mb-4 text-4xl font-black text-primary/10">“</div>
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.05em] text-primary">★★★★★</div>
              <p className="italic text-base" style={{ lineHeight: 1.7, color: 'var(--color-text-primary)' }}>
                "{testimonial.quote}"
              </p>
              <div className="mt-5" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {testimonial.name}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--color-muted)' }}>{testimonial.location}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

TestimonialsSection.propTypes = {
  testimonials: PropTypes.arrayOf(PropTypes.object).isRequired,
  className: PropTypes.string,
};

export default TestimonialsSection;
