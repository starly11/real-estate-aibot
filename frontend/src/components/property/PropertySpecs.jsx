import PropTypes from 'prop-types';
import { LuBath, LuBedDouble, LuRuler } from 'react-icons/lu';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

export function PropertySpecs({ beds, baths, sqft, className }) {
  return (
    <div
      className={cn('flex flex-wrap items-center', className)}
      style={{ fontSize: '14px', gap: '16px', color: tokens.colors.muted }}
    >
      <span className="flex items-center gap-2">
        <LuBedDouble className="text-sm" /> {beds} Bed
      </span>
      <span className="flex items-center gap-2">
        <LuBath className="text-sm" /> {baths} Bath
      </span>
      <span className="flex items-center gap-2">
        <LuRuler className="text-sm" /> {sqft.toLocaleString()} sqft
      </span>
    </div>
  );
}

PropertySpecs.propTypes = {
  beds: PropTypes.number.isRequired,
  baths: PropTypes.number.isRequired,
  sqft: PropTypes.number.isRequired,
  className: PropTypes.string,
};

export default PropertySpecs;
