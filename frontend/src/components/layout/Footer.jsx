import PropTypes from 'prop-types';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export function Footer({ className }) {
  return (
    <footer className={cn('bg-dark pt-16 text-textInverse', className)}>
      <div className="container grid gap-10 pb-12 lg:grid-cols-4">
        <div className="space-y-6">
          <h3 className="font-heading text-2xl font-bold tracking-tight">Prestige Realty</h3>
          <p className="text-sm text-textInverse opacity-70">
            Curated residences for discerning buyers. Precision-guided by AI and elevated by elite local agents.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.05em]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Quick Links
          </h4>
          <div className="flex flex-col text-[15px]" style={{ lineHeight: 2, color: 'rgba(255,255,255,0.8)' }}>
            <Link className="transition hover:text-white" to="/properties">Properties</Link>
            <Link className="transition hover:text-white" to="/about">About</Link>
            <Link className="transition hover:text-white" to="/contact">Contact</Link>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.05em]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Contact
          </h4>
          <div className="space-y-2 text-[15px]" style={{ lineHeight: 2, color: 'rgba(255,255,255,0.8)' }}>
            <p>300 Crescent Court, Dallas, TX</p>
            <p>(214) 555-0182</p>
            <p>concierge@prestigerealty.com</p>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.05em]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Social
          </h4>
          <div className="flex gap-4 text-lg" style={{ color: 'rgba(255,255,255,0.8)' }}>
            <a aria-label="Instagram" href="https://instagram.com" rel="noreferrer" target="_blank">
              <FaInstagram />
            </a>
            <a aria-label="LinkedIn" href="https://linkedin.com" rel="noreferrer" target="_blank">
              <FaLinkedinIn />
            </a>
            <a aria-label="Facebook" href="https://facebook.com" rel="noreferrer" target="_blank">
              <FaFacebookF />
            </a>
            <a aria-label="Twitter" href="https://twitter.com" rel="noreferrer" target="_blank">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
      <div
        className="mt-0 w-full border-t"
        style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)' }}
      >
        <div
          className="container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between"
          style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}
        >
          <span>© 2026 Prestige Realty. All rights reserved.</span>
          <span className="transition hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Privacy Policy · Terms of Service
          </span>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  className: PropTypes.string,
};

export default Footer;
