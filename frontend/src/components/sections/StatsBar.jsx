import PropTypes from 'prop-types';
import StatCard from '../ui/StatCard';
import { cn } from '../../utils/cn';

const stats = [
  { value: '500+', label: 'Properties Sold' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15', label: 'Years Experience' },
  { value: '24/7', label: 'AI Support Available', accent: true },
];

export function StatsBar({ className }) {
  return (
    <section className={cn('bg-dark py-20', className)}>
      <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} accent={stat.accent} label={stat.label} value={stat.value} />
        ))}
      </div>
    </section>
  );
}

StatsBar.propTypes = {
  className: PropTypes.string,
};

export default StatsBar;
