import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  as: TitleTag = 'h2',
  titleClassName,
  subtitleClassName,
  eyebrowClassName,
}) {
  const titleSize = TitleTag === 'h1' ? 'clamp(36px, 5vw, 68px)' : 'clamp(28px, 3.5vw, 42px)';

  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow ? (
        <span
          className={cn(
            'mb-4 block text-xs font-bold uppercase tracking-[0.05em] text-primary',
            eyebrowClassName,
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <TitleTag
        className={cn(
          'font-heading font-black leading-tight tracking-tight text-primary',
          titleClassName,
        )}
        style={{ fontSize: titleSize }}
      >
        {title}
      </TitleTag>
      {subtitle ? (
        <p
          className={cn(
            'mt-4 max-w-2xl text-base leading-[1.7] text-textSecondary',
            align === 'center' && 'mx-auto',
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center']),
  className: PropTypes.string,
  as: PropTypes.elementType,
  titleClassName: PropTypes.string,
  subtitleClassName: PropTypes.string,
  eyebrowClassName: PropTypes.string,
};

export default SectionHeading;
