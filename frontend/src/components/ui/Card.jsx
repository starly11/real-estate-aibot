import PropTypes from 'prop-types';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-surface',
  alt: 'bg-surfaceAlt',
  dark: 'bg-dark text-textInverse',
};

export function Card({
  as: Component = 'div',
  children,
  className,
  variant = 'default',
  shadow = true,
  padding,
  ...props
}) {
  return (
    <Component
      {...props}
      className={cn('overflow-hidden', padding, variants[variant], className)}
      style={{ boxShadow: shadow ? tokens.shadows.card : 'none', borderRadius: tokens.radii.lg }}
    >
      {children}
    </Component>
  );
}

Card.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'alt', 'dark']),
  shadow: PropTypes.bool,
  padding: PropTypes.string,
};

export default Card;
