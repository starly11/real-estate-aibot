import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

export function Divider({ className }) {
  return <div className={cn('h-px w-full bg-borderLight', className)} />;
}

Divider.propTypes = {
  className: PropTypes.string,
};

export default Divider;
