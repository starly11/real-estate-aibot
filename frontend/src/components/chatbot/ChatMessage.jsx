import PropTypes from 'prop-types';
import { tokens } from '../../tokens/design-tokens';
import { cn } from '../../utils/cn';

export function ChatMessage({ message, onQuickReply, className }) {
  const isBot = message.role === 'bot';

  return (
    <div className={cn('flex flex-col', isBot ? 'items-start' : 'items-end', className)}>
      <div
        style={{
          background: isBot ? tokens.colors.chatBubble : tokens.colors.accent,
          color: isBot ? tokens.colors.chatBubbleText : tokens.colors.textInverse,
          border: isBot ? `1px solid ${tokens.colors.chatBubbleBorder}` : 'none',
          borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
          padding: '10px 14px',
          maxWidth: '80%',
          alignSelf: isBot ? 'flex-start' : 'flex-end',
        }}
      >
        {message.text}
      </div>
      {isBot && message.quickReplies?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {message.quickReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => onQuickReply(reply, { source: 'quick' })}
              type="button"
              style={{
                background: tokens.colors.surface,
                border: `1.5px solid ${tokens.colors.accent}`,
                color: tokens.colors.accent,
                borderRadius: '20px',
                padding: '8px 16px',
                fontSize: '13px',
                transition: 'all 150ms ease',
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = tokens.colors.accent;
                event.currentTarget.style.color = tokens.colors.textInverse;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = tokens.colors.surface;
                event.currentTarget.style.color = tokens.colors.accent;
              }}
            >
              {reply}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

ChatMessage.propTypes = {
  message: PropTypes.shape({
    role: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    quickReplies: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  onQuickReply: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ChatMessage;
