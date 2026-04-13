import PropTypes from 'prop-types';
import Button from '../ui/Button';
import { useChatbot } from '../../hooks/useChatbot';
import { cn } from '../../utils/cn';

export function CtaBanner({ className }) {
  const { open } = useChatbot();

  return (
    <section className={cn('bg-primary py-20', className)}>
      <div className="container flex flex-col items-center text-center text-textInverse">
        <h2 className="max-w-3xl font-black tracking-tight" style={{ fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
          Ready to Find Your Perfect Home?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-textInverse opacity-80">
          Chat with our AI agent now. It takes less than 60 seconds to define your future lifestyle.
        </p>
        <Button
          className="mt-10 w-full border-textInverse bg-textInverse text-primary hover:bg-surfaceAlt md:w-auto"
          onClick={open}
          size="lg"
          variant="secondary"
        >
          Start Chatting Now
        </Button>
      </div>
    </section>
  );
}

CtaBanner.propTypes = {
  className: PropTypes.string,
};

export default CtaBanner;
