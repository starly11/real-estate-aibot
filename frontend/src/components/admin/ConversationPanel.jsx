import PropTypes from 'prop-types';
import { FiSend, FiX } from 'react-icons/fi';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { cn } from '../../utils/cn';

export function ConversationPanel({ lead, onClose, className }) {
  if (!lead) return null;

  return (
    <div className={cn('fixed inset-0 z-40 hidden lg:block', className)}>
      <button
        aria-label="Close conversation"
        className="absolute inset-0 cursor-pointer bg-black/30"
        onClick={onClose}
        type="button"
      />
      <aside className="conversation-panel absolute right-0 top-0 flex h-screen w-96 flex-col border-l border-border bg-surface">
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.05em] text-primary">Conversation Detail</h3>
          <Button caps={false} icon={<FiX />} onClick={onClose} size="sm" variant="ghost">
            <span className="sr-only">Close</span>
          </Button>
        </div>
        <div className="flex items-center gap-4 border-b border-border bg-surfaceAlt px-6 py-5">
          <Avatar name={lead.name} size={44} />
          <div>
            <p className="text-sm font-bold text-primary">{lead.name}</p>
            <p className="text-xs font-bold uppercase tracking-[0.05em] text-success">Online</p>
          </div>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {lead.conversation.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={cn(
                'flex flex-col text-xs',
                message.role === 'bot' ? 'items-start' : 'items-end',
              )}
            >
              <div
                className={cn(
                  'max-w-[80%] px-4 py-3 leading-relaxed',
                  message.role === 'bot' ? 'bg-surfaceAlt text-textPrimary' : 'bg-primary text-textInverse',
                )}
              >
                {message.text}
              </div>
              <span className="mt-1 text-xs uppercase tracking-[0.05em] text-textSecondary">
                {message.role === 'bot' ? 'Bot' : lead.name} • {message.time}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-border px-6 py-5">
          <Button fullWidth variant="primary">
            Message on WhatsApp
          </Button>
          <div className="mt-4">
            <Input
              endAdornment={<FiSend />}
              placeholder="Type an internal note..."
            />
          </div>
        </div>
      </aside>
    </div>
  );
}

ConversationPanel.propTypes = {
  lead: PropTypes.shape({
    name: PropTypes.string.isRequired,
    conversation: PropTypes.arrayOf(
      PropTypes.shape({
        role: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        time: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }),
  onClose: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ConversationPanel;
