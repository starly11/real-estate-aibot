import PropTypes from 'prop-types';
import { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import { useChatbot } from '../../hooks/useChatbot';
import { cn } from '../../utils/cn';

export function ContactColumns({ className }) {
  const { open, sendMessage } = useChatbot();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    intent: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (field) => (event) => {
    setFormState((current) => ({ ...current, [field]: event.target.value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formState.name.trim()) nextErrors.name = 'This field is required';
    if (!formState.email.trim()) {
      nextErrors.email = 'This field is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (!formState.phone.trim()) nextErrors.phone = 'This field is required';
    if (!formState.intent) nextErrors.intent = 'This field is required';
    if (!formState.message.trim()) nextErrors.message = 'This field is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section className={cn('section-shell bg-background', className)}>
      <div className="container grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <Card className="space-y-6 text-textInverse" padding="p-12" variant="dark">
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold">Alex - AI Property Assistant</h3>
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-textInverse opacity-80">
              <span className="h-2 w-2 rounded-full bg-success" />
              Online
            </span>
          </div>
          <p className="text-base leading-[1.7] text-textInverse opacity-80">
            Get instant property matches, market stats, and availability from our AI property assistant.
          </p>
          <div className="rounded-md border border-white/15 bg-white/10 px-4 py-3 text-base text-textInverse">
            "Looking for a 4BR with a backyard under $700K in Preston Hollow."
          </div>
          <div className="flex flex-wrap gap-2">
            {['Buy', 'Rent', 'Just Exploring'].map((item) => (
              <button
                className="rounded-full border border-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.05em] text-textInverse transition hover:bg-white/15"
                key={item}
                onClick={() => {
                  open();
                  sendMessage(item, { source: 'quick' });
                }}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <Button
            className="w-full border-textInverse text-textInverse hover:bg-textInverse/10 sm:w-auto"
            onClick={open}
            variant="secondary"
          >
            Open Chat Now
          </Button>
        </Card>
        <Card padding="p-12" variant="alt">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <Input label="Full Name" onChange={handleChange('name')} placeholder="Alex Morgan" value={formState.name} />
              {errors.name ? <div className="mt-2 text-xs text-red-500">{errors.name}</div> : null}
            </div>
            <div>
              <Input label="Email" onChange={handleChange('email')} placeholder="alex@prestigerealty.com" type="email" value={formState.email} />
              {errors.email ? <div className="mt-2 text-xs text-red-500">{errors.email}</div> : null}
            </div>
            <div>
              <Input label="Phone" onChange={handleChange('phone')} placeholder="(214) 555-0112" value={formState.phone} />
              {errors.phone ? <div className="mt-2 text-xs text-red-500">{errors.phone}</div> : null}
            </div>
            <div>
              <Select
                label="I am looking to..."
                onChange={handleChange('intent')}
                options={[
                  { value: '', label: 'Select an option' },
                  { value: 'buy', label: 'Buy a home' },
                  { value: 'rent', label: 'Rent a home' },
                  { value: 'sell', label: 'Sell my home' },
                ]}
                value={formState.intent}
              />
              {errors.intent ? <div className="mt-2 text-xs text-red-500">{errors.intent}</div> : null}
            </div>
            <div>
              <Textarea
                label="Tell us what you are looking for"
                onChange={handleChange('message')}
                placeholder="Neighborhoods, budget, timelines..."
                value={formState.message}
              />
              {errors.message ? <div className="mt-2 text-xs text-red-500">{errors.message}</div> : null}
            </div>
            <Button fullWidth loading={status === 'loading'} type="submit" variant="primary">
              Submit Inquiry
            </Button>
            {status === 'success' ? (
              <div className="flex items-center justify-center gap-2 rounded-md bg-success/10 px-4 py-3 text-sm font-semibold text-success">
                <FiCheckCircle />
                Message sent! We'll reply within 2 hours.
              </div>
            ) : null}
          </form>
        </Card>
      </div>
    </section>
  );
}

ContactColumns.propTypes = {
  className: PropTypes.string,
};

export default ContactColumns;
