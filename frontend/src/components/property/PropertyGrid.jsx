import PropTypes from 'prop-types';
import PropertyCard from './PropertyCard';
import { cn } from '../../utils/cn';

export function PropertyGrid({ properties, className }) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3', className)}>
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

PropertyGrid.propTypes = {
  properties: PropTypes.arrayOf(PropTypes.object).isRequired,
  className: PropTypes.string,
};

export default PropertyGrid;
