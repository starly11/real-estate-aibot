import PropTypes from 'prop-types';
import SectionHeading from '../ui/SectionHeading';
import PropertyCard from '../property/PropertyCard';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

export function FeaturedProperties({ properties, className }) {
  return (
    <section className={cn('bg-surfaceAlt', className)} style={{ paddingTop: '80px', paddingBottom: '80px' }}>
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" style={{ marginBottom: '40px' }}>
          <SectionHeading
            eyebrow="Curated Collection"
            subtitle="A handpicked portfolio of modern estates and architectural landmarks."
            title="Featured Properties"
          />
          <Button caps={false} href="/properties" size="sm" variant="ghost">
            View All
          </Button>
        </div>
        <div className="featured-grid grid gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}

FeaturedProperties.propTypes = {
  properties: PropTypes.arrayOf(PropTypes.object).isRequired,
  className: PropTypes.string,
};

export default FeaturedProperties;
