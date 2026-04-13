import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import Card from './Card';
import { cn } from '../../utils/cn';

export function StatCard({ value, label, accent = false, className }) {
  const initialDisplay = value.includes('/') ? value : `0${value.replace(/[\d.]+/, '')}`;
  const [displayValue, setDisplayValue] = useState(initialDisplay);
  const ref = useRef(null);

  useEffect(() => {
    if (value.includes('/')) {
      setDisplayValue(value);
      return;
    }
    const match = value.match(/([\d.]+)/);
    if (!match) return;
    const target = Number(match[0]);
    const suffix = value.replace(match[0], '');
    let start = null;
    let frameId = null;
    let hasAnimated = false;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / 1500, 1);
      const current = Math.round(target * progress);
      setDisplayValue(`${current}${suffix}`);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            frameId = window.requestAnimationFrame(animate);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.6 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [value]);

  return (
    <Card
      className={cn(
        'flex flex-col items-center justify-center gap-2 border border-white/10 text-center text-textInverse',
        accent ? 'bg-primary' : 'bg-dark',
        className,
      )}
      padding="px-6 py-10"
      shadow={false}
      variant="dark"
    >
      <span className="font-heading text-5xl font-extrabold tracking-tight" ref={ref}>
        {displayValue}
      </span>
      <span className="text-xs font-bold uppercase tracking-[0.05em] text-textInverse opacity-70">{label}</span>
    </Card>
  );
}

StatCard.propTypes = {
  value: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  accent: PropTypes.bool,
  className: PropTypes.string,
};

export default StatCard;
