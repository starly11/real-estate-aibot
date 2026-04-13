import PropTypes from 'prop-types';
import { FiActivity, FiCompass, FiShield, FiTrendingUp } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

const items = [
  {
    title: 'AI-Powered',
    description: 'Predictive analytics highlight appreciation opportunities before the market moves.',
    icon: FiActivity,
  },
  {
    title: 'No Missed Leads',
    description: 'Every inquiry receives a tailored response within seconds, day or night.',
    icon: FiTrendingUp,
  },
  {
    title: 'Transparent Process',
    description: 'Track every milestone in real time, from first chat to closing day.',
    icon: FiShield,
  },
  {
    title: 'Local Expertise',
    description: 'Agents hyper-localize strategy across Dallas’ most coveted neighborhoods.',
    icon: FiCompass,
  },
];

export function WhyDifferent({ className }) {
  return (
    <section className={cn('section-shell bg-surfaceAlt', className)}>
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="The Curator Edge"
          subtitle="Precision service built on transparency, speed, and local mastery."
          title="Why We Are Different"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} padding="p-8" shadow={false}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center bg-primary text-textInverse">
                  <Icon />
                </div>
                <h3 className="text-[18px] font-semibold">{item.title}</h3>
                <p className="mt-4 text-base text-textSecondary" style={{ lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

WhyDifferent.propTypes = {
  className: PropTypes.string,
};

export default WhyDifferent;
