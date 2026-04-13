import PropTypes from 'prop-types';
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

const info = [
  {
    title: 'Location',
    description: '300 Crescent Court, Dallas, TX 75201',
    icon: FiMapPin,
  },
  {
    title: 'Hours',
    description: 'Mon-Fri 9am-7pm · Sat 10am-4pm',
    icon: FiClock,
  },
  {
    title: 'Contact',
    description: '(214) 555-0182 · concierge@prestigerealty.com',
    icon: FiPhone,
  },
];

export function OfficeInfo({ className }) {
  return (
    <section className={cn('section-shell bg-surfaceAlt', className)}>
      <div className="container grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {info.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} padding="p-8" shadow={false}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-primary text-textInverse">
                <Icon />
              </div>
              <h3 className="text-lg font-bold text-primary">{item.title}</h3>
              <p className="mt-3 text-base text-textSecondary">{item.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

OfficeInfo.propTypes = {
  className: PropTypes.string,
};

export default OfficeInfo;
