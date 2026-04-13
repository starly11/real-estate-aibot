import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FiSend, FiX } from 'react-icons/fi';
import { useChatbot } from '../../hooks/useChatbot';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Input from '../ui/Input';
import ChatMessage from './ChatMessage';
import { cn } from '../../utils/cn';

export function ChatbotPanel({ className }) {
  const { isOpen, close, messages, sendMessage, typing, stage, leadCaptured } = useChatbot();
  const [draft, setDraft] = useState('');
  const [captureName, setCaptureName] = useState('');
  const [capturePhone, setCapturePhone] = useState('');

  const submit = (event) => {
    event.preventDefault();
    sendMessage(draft, { source: 'input' });
    setDraft('');
  };

  const submitCapture = (event) => {
    event.preventDefault();
    if (!captureName.trim() || !capturePhone.trim()) return;
    sendMessage(`My name is ${captureName.trim()} and my phone number is ${capturePhone.trim()}.`, {
      source: 'capture',
    });
    setCaptureName('');
    setCapturePhone('');
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.section
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'chatbot-panel fixed z-[1999] flex flex-col overflow-hidden bg-surface shadow-card',
            className,
          )}
          exit={{ opacity: 0, y: 24 }}
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <header className="flex items-center bg-accent px-5 py-4 text-textInverse">
            <div className="flex items-center gap-3">
              <Avatar name="Alex" size={40} />
              <div>
                <div className="font-bold">Alex - AI Property Assistant</div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.05em] text-textInverse opacity-80">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  Online
                </div>
              </div>
            </div>
            <button
              aria-label="Close chat"
              onClick={close}
              type="button"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 200ms ease',
                flexShrink: 0,
                marginLeft: 'auto',
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = 'transparent';
              }}
            >
              <FiX size={20} />
            </button>
          </header>
          <div className="flex-1 space-y-4 overflow-y-auto bg-background px-4 py-5">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                onQuickReply={sendMessage}
              />
            ))}
            {typing ? (
              <div
                className="inline-flex items-center gap-2 px-4 py-3"
                style={{ backgroundColor: 'var(--color-chat-bubble)', borderRadius: '16px' }}
              >
                <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: 'var(--color-chat-dot)', animationDelay: '0ms' }} />
                <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: 'var(--color-chat-dot)', animationDelay: '150ms' }} />
                <span className="h-2 w-2 animate-bounce rounded-full" style={{ backgroundColor: 'var(--color-chat-dot)', animationDelay: '300ms' }} />
              </div>
            ) : null}
          </div>
          {stage === 'capture' && !leadCaptured ? (
            <form className="border-t border-border bg-surface p-4" onSubmit={submitCapture}>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  onChange={(event) => setCaptureName(event.target.value)}
                  placeholder="Enter name"
                  value={captureName}
                />
                <Input
                  onChange={(event) => setCapturePhone(event.target.value)}
                  placeholder="Enter phone number"
                  value={capturePhone}
                />
              </div>
              <div className="mt-3 flex items-center justify-end">
                <Button className="min-w-24 px-4" icon={<FiSend />} size="md" type="submit" variant="primary">
                  Send
                </Button>
              </div>
            </form>
          ) : (
            <form className="border-t border-border bg-surface p-4" onSubmit={submit}>
              <div className="flex items-center gap-3">
                <Input
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Ask about buying, renting, or an address..."
                  value={draft}
                />
                <Button className="min-w-12 px-4" icon={<FiSend />} size="md" type="submit" variant="primary">
                  Send
                </Button>
              </div>
            </form>
          )}
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

ChatbotPanel.propTypes = {
  className: PropTypes.string,
};

export default ChatbotPanel;
