import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

const variantClasses = {
  primary: 'bg-accent text-textInverse hover:bg-accentDark hover:scale-[1.02]',
  secondary: 'border border-primary text-primary hover:bg-primary hover:text-textInverse',
  ghost: 'text-primary hover:underline',
  dark: 'bg-dark text-textInverse hover:bg-primary',
  danger: 'bg-warning text-textInverse hover:bg-warning',
};

const sizeClasses = {
  sm: 'min-h-8 px-4 text-xs',
  md: 'min-h-11 px-6 text-xs',
  lg: 'min-h-12 px-8 text-sm',
};

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    children,
    onClick,
    href,
    disabled = false,
    loading = false,
    icon,
    iconPosition = 'left',
    fullWidth = false,
    caps = true,
    className,
    type = 'button',
    radius = tokens.radii.md,
    ...props
  },
  ref,
) {
  const Component = href ? 'a' : 'button';
  const content = loading ? (
    <span
      aria-hidden="true"
      className="h-4 w-4 animate-spin border-2 border-current border-t-transparent"
    />
  ) : (
    <>
      {icon && iconPosition === 'left' ? <span className="text-base">{icon}</span> : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? <span className="text-base">{icon}</span> : null}
    </>
  );

  return (
    <Component
      {...props}
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 border-transparent font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50',
        caps ? 'uppercase tracking-[0.05em]' : 'tracking-normal',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      href={href}
      onClick={onClick}
      style={{ borderRadius: radius, transition: tokens.transitions.default }}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled || loading}
    >
      {content}
    </Component>
  );
});

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'dark', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  href: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  fullWidth: PropTypes.bool,
  caps: PropTypes.bool,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  radius: PropTypes.string,
};

export default Button;
