import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { BsChatDotsFill } from 'react-icons/bs';
import Button from '../ui/Button';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

export function ChatbotButton({ onClick, className, isOpen }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setShowTooltip(true), 3000);
    const hideTimer = window.setTimeout(() => setShowTooltip(false), 6000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const handleClick = () => {
    setShowTooltip(false);
    setHasUnread(false);
    onClick();
  };

  return (
    <div className={cn('fixed bottom-6 right-6', isOpen ? 'z-[1500] chatbot-button--raised' : 'z-[2000]', className)}>
      {showTooltip ? (
        <div className="absolute bottom-full right-0 mb-4 whitespace-nowrap bg-dark px-4 py-3 text-sm text-textInverse shadow-card">
          Hi! Need help finding a property?
        </div>
      ) : null}
      <div className="relative">
        <span
          className="chatbot-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-accent/30"
          aria-hidden="true"
        />
        {hasUnread && !isOpen ? <span className="chatbot-unread">1</span> : null}
        <Button
          caps={false}
          className="chatbot-button relative z-10 h-16 w-16 min-h-0 p-0"
          icon={<BsChatDotsFill className="relative text-2xl" />}
          onClick={handleClick}
          radius={tokens.radii.full}
          size="sm"
          variant="primary"
        >
          <span className="sr-only">Open AI property assistant</span>
        </Button>
      </div>
    </div>
  );
}

ChatbotButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  className: PropTypes.string,
  isOpen: PropTypes.bool,
};

export default ChatbotButton;
