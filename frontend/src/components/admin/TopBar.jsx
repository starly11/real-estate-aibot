import PropTypes from 'prop-types';
import { FiBell, FiCalendar } from 'react-icons/fi';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { cn } from '../../utils/cn';

export function TopBar({ className }) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <header
      className={cn(
        'fixed left-16 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-6 backdrop-blur lg:left-56 lg:px-10',
        className,
      )}
    >
      <div>
        <h2 className="text-lg font-bold text-primary">Dashboard</h2>
        <p className="text-xs text-textSecondary">{formattedDate}</p>
      </div>
      <div className="flex items-center gap-5">
        <div className="hidden w-72 md:block">
          <Input placeholder="Search leads or properties..." />
        </div>
        <Button caps={false} icon={<FiBell />} size="sm" variant="ghost">
          Alerts
        </Button>
        <Button caps={false} icon={<FiCalendar />} size="sm" variant="ghost">
          Calendar
        </Button>
        <Avatar name="Alex Morgan" size={36} />
      </div>
    </header>
  );
}

TopBar.propTypes = {
  className: PropTypes.string,
};

export default TopBar;
