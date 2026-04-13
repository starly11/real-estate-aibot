import PropTypes from 'prop-types';
import { useState } from 'react';
import { cn } from '../../utils/cn';

export function ImageWithSkeleton({
  src,
  alt,
  className,
  style,
  imgClassName,
  loading = 'lazy',
  ...props
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn('relative overflow-hidden', className)} style={style}>
      {!loaded ? <div className="image-skeleton absolute inset-0" /> : null}
      <img
        {...props}
        alt={alt}
        className={cn('h-full w-full object-cover', imgClassName, loaded ? 'opacity-100' : 'opacity-0')}
        loading={loading}
        onLoad={() => setLoaded(true)}
        src={src}
      />
    </div>
  );
}

ImageWithSkeleton.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  style: PropTypes.object,
  imgClassName: PropTypes.string,
  loading: PropTypes.oneOf(['eager', 'lazy']),
};

export default ImageWithSkeleton;
