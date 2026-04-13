import PropTypes from 'prop-types';
import { useChatbot } from '../../hooks/useChatbot';
import ChatbotButton from './ChatbotButton';
import ChatbotPanel from './ChatbotPanel';
import { cn } from '../../utils/cn';

export function ChatbotWidget({ className }) {
  const { toggle, isOpen } = useChatbot();

  return (
    <div className={cn(className)}>
      <ChatbotPanel />
      <ChatbotButton isOpen={isOpen} onClick={toggle} />
    </div>
  );
}

ChatbotWidget.propTypes = {
  className: PropTypes.string,
};

export default ChatbotWidget;
