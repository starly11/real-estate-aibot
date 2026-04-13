import PropTypes from 'prop-types';
import { FiChevronDown } from 'react-icons/fi';
import { cn } from '../../utils/cn';

export function Select({ label, options, className, ...props }) {
  return (
    <label className={cn(label ? 'block space-y-3' : 'block', className)}>
      {label ? (
        <span className="block" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
          {label}
        </span>
      ) : null}
      <span className="relative block border-b border-border bg-transparent px-0 py-2">
        <select
          className="w-full border-0 bg-transparent p-0 pr-8 text-base font-medium text-textPrimary focus:ring-0"
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FiChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-textSecondary" />
      </span>
    </label>
  );
}

Select.propTypes = {
  label: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  className: PropTypes.string,
};

export default Select;
