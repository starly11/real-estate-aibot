import PropTypes from 'prop-types';
import Navbar from './Navbar';
import Footer from './Footer';
import ChatbotWidget from '../chatbot/ChatbotWidget';
import usePageFadeIn from '../../hooks/usePageFadeIn';
import { cn } from '../../utils/cn';

export function PageWrapper({ children, className }) {
  const isVisible = usePageFadeIn();

  return (
    <div className={cn('flex min-h-screen flex-col bg-background', className)}>
      <Navbar />
      <main className={cn('page-fade pt-[var(--spacing-nav-height)]', isVisible && 'page-fade--visible')}>
        {children}
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}

PageWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default PageWrapper;
