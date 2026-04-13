import PropTypes from 'prop-types';
import { useState } from 'react';
import { FiGrid, FiLogOut, FiMessageSquare, FiSettings, FiUsers } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

const navItems = [
  { label: 'Dashboard', icon: FiGrid },
  { label: 'All Leads', icon: FiUsers },
  { label: 'Conversations', icon: FiMessageSquare },
  { label: 'Settings', icon: FiSettings },
];

export function Sidebar({ className }) {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const navigate = useNavigate();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen w-16 flex-col border-r border-border bg-surfaceAlt px-3 py-8 lg:w-56 lg:px-6',
        className,
      )}
    >
      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-[0.05em] text-primary lg:text-xl">
          PR
        </div>
        <div className="hidden text-xs font-semibold uppercase tracking-[0.05em] text-textSecondary lg:block">
          Agency Portal
        </div>
      </div>
      <nav className="mt-10 flex flex-1 flex-col gap-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Button
              caps={false}
              key={item.label}
              className={cn(
                'flex items-center gap-3 border-l-2 border-transparent px-2 py-3 text-left text-sm font-semibold text-textSecondary transition hover:bg-primary/10 hover:text-primary',
                activeItem === item.label && 'border-primary bg-surface text-primary',
              )}
              onClick={() => setActiveItem(item.label)}
              size="sm"
              type="button"
              variant="ghost"
            >
              <Icon />
              <span className="hidden lg:inline">{item.label}</span>
            </Button>
          );
        })}
      </nav>
      <div className="border-t border-border pt-6">
        <Button
          caps={false}
          className="flex w-full items-center gap-3 text-left text-xs font-semibold text-textSecondary hover:bg-primary/10 hover:text-primary"
          icon={<FiLogOut />}
          onClick={() => {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            navigate('/admin/login');
          }}
          size="sm"
          variant="ghost"
        >
          Logout
        </Button>
      </div>
    </aside>
  );
}

Sidebar.propTypes = {
  className: PropTypes.string,
};

export default Sidebar;
