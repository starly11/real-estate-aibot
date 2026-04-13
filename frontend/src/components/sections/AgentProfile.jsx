import PropTypes from 'prop-types';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import ImageWithSkeleton from '../ui/ImageWithSkeleton';
import { useChatbot } from '../../hooks/useChatbot';
import { cn } from '../../utils/cn';

const highlights = ['500+ Homes Sold', 'Top 1% Agent', '$180M+ Sales', '15 Years'];

export function AgentProfile({ className }) {
  const { open } = useChatbot();

  return (
    <section className={cn('section-shell bg-background', className)}>
      <div className="container grid gap-14 lg:grid-cols-[1.1fr_1.4fr] lg:items-center">
        <div className="bg-surfaceAlt p-6">
          <ImageWithSkeleton
            alt="James Anderson"
            className="h-full w-full"
            src="https://res.cloudinary.com/dstbbpufy/image/upload/e_upscale/pmqcfu6envipxugjt1md.png"
          />
        </div>
        <div className="space-y-6">
          <div className="text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">
            Meet Your Agent
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary">James Anderson</h2>
          <p className="text-xs uppercase tracking-[0.05em] text-textSecondary">
            Principal Agent &amp; Founder
          </p>
          <div className="h-0.5 w-24 bg-primary" />
          <p className="text-base leading-[1.7] text-textSecondary">
            For over 15 years, James has specialized in architectural masterpieces and off-market listings.
            His team blends AI insight with deep market knowledge to secure decisive, confident outcomes.
          </p>
          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button className="w-full sm:w-auto" onClick={open} variant="primary">
              Chat with Our AI Agent
            </Button>
            <Button caps={false} className="w-full sm:w-auto" href="/properties" variant="secondary">
              View Properties
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

AgentProfile.propTypes = {
  className: PropTypes.string,
};

export default AgentProfile;
