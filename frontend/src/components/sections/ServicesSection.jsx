import PropTypes from 'prop-types';
import { FiCpu, FiMessageCircle, FiShield } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

const services = [
  {
    title: 'AI Property Matching',
    description:
      'Our neural engine learns your lifestyle preferences to curate a bespoke collection beyond standard filters.',
    icon: FiCpu,
  },
  {
    title: '24/7 Lead Response',
    description:
      'Never wait for a callback. Prestige AI handles inquiries, schedules tours, and shares key insights instantly.',
    icon: FiMessageCircle,
  },
  {
    title: 'Expert Local Agents',
    description:
      'Technology guided by elite agents who understand negotiation, market timing, and luxury positioning.',
    icon: FiShield,
  },
];

export function ServicesSection({ className }) {
  return (
    <section className={cn('section-shell bg-background', className)}>
      <div className="container">
        <SectionHeading
          eyebrow="The Prestige Edge"
          subtitle="A calm, data-driven experience built for luxury decision-makers."
          title="Why Choose Prestige Realty"
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="space-y-0 border-l-4 border-transparent transition duration-300 hover:border-accent"
                padding="p-8"
                shadow={false}
                style={{ minHeight: '240px' }}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center bg-surfaceAlt text-primary">
                  <Icon className="text-xl" />
                </div>
                <h3 className="mb-3 text-[18px] font-semibold tracking-tight">{service.title}</h3>
                <p className="text-base" style={{ lineHeight: 1.7, color: 'var(--color-muted)' }}>
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

ServicesSection.propTypes = {
  className: PropTypes.string,
};

export default ServicesSection;
