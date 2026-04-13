import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

const badgeStyles = {
  'New Listing': 'bg-info text-textInverse',
  Featured: 'bg-primary text-textInverse',
  'Price Reduced': 'bg-warning text-textInverse',
  'For Sale': 'bg-primary text-textInverse',
  'For Rent': 'bg-surface text-primary',
  Sold: 'bg-success text-textInverse',
  new: 'bg-info text-textInverse',
  contacted: 'bg-warning text-textInverse',
  closed: 'bg-success text-textInverse',
  not_interested: 'bg-muted text-textInverse',
};

export function Badge({ children, tone, className }) {
  const isNewListing = tone === 'New Listing' || children === 'New Listing';

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-bold uppercase tracking-[0.05em]',
        isNewListing && 'badge-pulse',
        badgeStyles[tone || children] || 'bg-surfaceAlt text-textPrimary',
        className,
      )}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  tone: PropTypes.string,
  className: PropTypes.string,
};

export default Badge;
