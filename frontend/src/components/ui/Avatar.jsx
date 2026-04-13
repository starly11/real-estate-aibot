import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export function Avatar({ src, name, size = 48, className }) {
  if (src) {
    return (
      <img
        alt={name}
        className={cn('object-cover', className)}
        loading="lazy"
        src={src}
        style={{ width: size, height: size }}
      />
    );
  }

  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      className={cn('flex items-center justify-center bg-primary font-bold text-textInverse', className)}
      style={{ width: size, height: size }}
    >
      {initials}
    </div>
  );
}

Avatar.propTypes = {
  src: PropTypes.string,
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  className: PropTypes.string,
};

export default Avatar;
