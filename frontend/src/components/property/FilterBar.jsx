import PropTypes from 'prop-types';
import Button from '../ui/Button';
import Select from '../ui/Select';
import { cn } from '../../utils/cn';

const defaultOptions = {
  type: [
    { value: '', label: 'Property Type' },
    { value: 'estate', label: 'Estate' },
    { value: 'villa', label: 'Modern Villa' },
    { value: 'penthouse', label: 'Penthouse' },
  ],
  price: [
    { value: '', label: 'Price Range' },
    { value: '0-500', label: 'Up to $500K' },
    { value: '500-800', label: '$500K - $800K' },
    { value: '800+', label: '$800K+' },
  ],
  beds: [
    { value: '', label: 'Bedrooms' },
    { value: '2', label: '2+' },
    { value: '3', label: '3+' },
    { value: '4', label: '4+' },
  ],
  baths: [
    { value: '', label: 'Bathrooms' },
    { value: '2', label: '2+' },
    { value: '3', label: '3+' },
    { value: '4', label: '4+' },
  ],
  status: [
    { value: '', label: 'Status' },
    { value: 'sale', label: 'For Sale' },
    { value: 'rent', label: 'For Rent' },
    { value: 'sold', label: 'Sold' },
  ],
};

export function FilterBar({ className, filters, onChange, onClear, onApply, loading }) {
  return (
    <section className={cn('bg-surfaceAlt p-10', className)}>
      <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
          <Select onChange={onChange('type')} options={defaultOptions.type} value={filters.type} />
          <Select onChange={onChange('price')} options={defaultOptions.price} value={filters.price} />
          <Select onChange={onChange('beds')} options={defaultOptions.beds} value={filters.beds} />
          <Select onChange={onChange('baths')} options={defaultOptions.baths} value={filters.baths} />
          <Select onChange={onChange('status')} options={defaultOptions.status} value={filters.status} />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
          <Button caps={false} onClick={onClear} size="sm" variant="ghost">
            Clear All
          </Button>
          <Button className="w-full sm:w-auto" loading={loading} onClick={onApply} variant="primary">
            Apply Filters
          </Button>
        </div>
      </div>
    </section>
  );
}

FilterBar.propTypes = {
  className: PropTypes.string,
  filters: PropTypes.shape({
    type: PropTypes.string,
    price: PropTypes.string,
    beds: PropTypes.string,
    baths: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  onApply: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

export default FilterBar;
