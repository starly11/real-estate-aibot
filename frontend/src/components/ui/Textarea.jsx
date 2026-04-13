import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export function Textarea({ label, className, ...props }) {
  return (
    <label className={cn(label ? 'block space-y-3' : 'block', className)}>
      {label ? (
        <span className="block" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
          {label}
        </span>
      ) : null}
      <span className="block border-b border-border bg-surfaceAlt px-4 py-4 transition focus-within:border-primary">
        <textarea
          className="min-h-32 w-full resize-y border-0 bg-transparent p-0 text-base leading-7 focus:ring-0"
          {...props}
        />
      </span>
    </label>
  );
}

Textarea.propTypes = {
  label: PropTypes.string,
  className: PropTypes.string,
};

export default Textarea;
