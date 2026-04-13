import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export function Input({ label, className, endAdornment, type = 'text', ...props }) {
  if (type === 'checkbox' || type === 'radio') {
    return (
      <label className={cn('inline-flex items-center gap-2', className)}>
        <input className="h-4 w-4 border-border focus:ring-primary" type={type} {...props} />
        {label ? <span className="text-xs font-semibold text-textSecondary">{label}</span> : null}
      </label>
    );
  }

  return (
    <label className={cn(label ? 'block space-y-3' : 'block', className)}>
      {label ? (
        <span className="block" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
          {label}
        </span>
      ) : null}
      <span className="flex items-center border-b border-border bg-surfaceAlt px-4 py-4 transition focus-within:border-primary">
        <input className="w-full border-0 bg-transparent p-0 text-base focus:ring-0" type={type} {...props} />
        {endAdornment}
      </span>
    </label>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
  endAdornment: PropTypes.node,
  type: PropTypes.string,
};

export default Input;
