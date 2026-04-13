import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { useChatbot } from '../../hooks/useChatbot';
import useScrolled from '../../hooks/useScrolled';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

const navLinks = [
  { label: 'Properties', to: '/properties' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ className }) {
  const scrolled = useScrolled();
  const { open } = useChatbot();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activePath = useMemo(() => location.pathname, [location.pathname]);
  const hasHero = activePath === '/' || activePath === '/about';
  const isTransparent = !scrolled && hasHero;

  const linkBase = isTransparent
    ? 'text-textInverse hover:text-textInverse'
    : 'text-textSecondary hover:text-primary';
  const linkActive = isTransparent ? 'border-textInverse text-textInverse' : 'border-primary text-primary';

  return (
    <nav
      className={cn(
        'fixed top-0 z-[1000] w-full',
        isTransparent ? 'bg-transparent' : 'bg-background shadow-nav',
        isTransparent ? '' : 'backdrop-blur',
        className,
      )}
      style={{
        height: 'var(--spacing-nav-height)',
        backgroundImage: isTransparent
          ? 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 100%)'
          : 'none',
        transition: 'all 300ms ease',
        willChange: 'background-color, color',
      }}
    >
      <div className="container flex h-full items-center justify-between">
        <NavLink
          className={cn(
            'font-heading text-2xl font-black tracking-tight',
            isTransparent ? 'text-textInverse' : 'text-primary',
          )}
          to="/"
        >
          Prestige Realty
        </NavLink>
        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              className={cn(
                'nav-link text-xs font-bold uppercase tracking-[0.05em] transition',
                linkBase,
                activePath === link.to && `border-b-2 pb-1 ${linkActive}`,
              )}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          <Button
            className={isTransparent ? 'border-textInverse text-textInverse hover:bg-textInverse/10' : ''}
            onClick={open}
            size="md"
            variant={isTransparent ? 'secondary' : 'primary'}
          >
            Talk to Our AI Agent
          </Button>
        </div>
        <button
          aria-label="Open menu"
          className={cn(
            'ml-auto flex h-9 w-9 items-center justify-center rounded-full transition lg:hidden',
            isTransparent
              ? 'text-textInverse hover:bg-white/10'
              : 'text-primary hover:bg-primary/10',
          )}
          onClick={() => setMobileOpen(true)}
          type="button"
        >
          <HiMenu size={28} />
        </button>
      </div>
      {mobileOpen ? (
        <div className="fixed inset-0 z-[1100] flex flex-col items-center justify-center gap-8 bg-dark">
          <button
            aria-label="Close menu"
            className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center text-white"
            onClick={() => setMobileOpen(false)}
            type="button"
          >
            <HiX size={28} />
          </button>
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                className="text-2xl font-medium text-white"
                onClick={() => setMobileOpen(false)}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
            <Button className="border-textInverse text-textInverse hover:bg-textInverse/10" onClick={open} size="lg" variant="secondary">
              Talk to Our AI Agent
            </Button>
          </div>
        </div>
      ) : null}
    </nav>
  );
}

Navbar.propTypes = {
  className: PropTypes.string,
};

export default Navbar;
