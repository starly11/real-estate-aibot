import PropTypes from 'prop-types';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

export function AdminStatCard({ label, value, hint, icon, className }) {
  return (
    <Card className={cn('relative flex flex-col gap-2 p-6', className)} variant="default">
      {icon ? (
        <span className="absolute right-4 top-4 text-accent" style={{ width: 28, height: 28 }}>
          {icon}
        </span>
      ) : null}
      <span className="text-xs font-semibold uppercase tracking-[0.05em] text-textSecondary" style={{ marginBottom: '8px' }}>
        {label}
      </span>
      <span className="text-4xl font-bold text-primary" style={{ fontSize: '36px' }}>
        {value}
      </span>
      {hint ? <span className="text-xs text-textSecondary">{hint}</span> : null}
    </Card>
  );
}

AdminStatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  hint: PropTypes.string,
  icon: PropTypes.node,
  className: PropTypes.string,
};

export default AdminStatCard;
