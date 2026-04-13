import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { AiFillHeart } from 'react-icons/ai';
import { useState } from 'react';
import { useChatbot } from '../../hooks/useChatbot';
import { formatCurrency } from '../../utils/formatCurrency';
import { tokens } from '../../tokens/design-tokens';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Divider from '../ui/Divider';
import ImageWithSkeleton from '../ui/ImageWithSkeleton';
import PropertySpecs from './PropertySpecs';
import { cn } from '../../utils/cn';

export function PropertyCard({ property, className }) {
  const { askAboutProperty } = useChatbot();
  const [saved, setSaved] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      <Card
        as="article"
        className={cn('group relative border border-borderLight shadow-card transition hover:shadow-cardHover', className)}
        padding="p-0"
        shadow={false}
        style={{ minWidth: '300px', minHeight: '420px' }}
      >
        <div className="relative overflow-hidden" style={{ height: '220px' }}>
          <ImageWithSkeleton
            alt={property.address}
            className="transition duration-700 group-hover:scale-105"
            imgClassName="object-center"
            src={property.image}
            style={{ height: '220px' }}
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            {property.tag ? <Badge>{property.tag}</Badge> : <Badge>{property.status}</Badge>}
          </div>
          <div className="absolute right-4 top-4">
            <Button
              caps={false}
              icon={saved ? <AiFillHeart /> : <FiHeart />}
              radius="9999px"
              size="sm"
              variant="secondary"
              onClick={() => setSaved((current) => !current)}
              className={saved ? 'text-red-500' : ''}
              aria-pressed={saved}
            >
              <span className="sr-only">Save</span>
            </Button>
          </div>
          <span className="absolute bottom-4 left-4 bg-dark px-4 py-2 text-2xl font-black tracking-tight text-textInverse">
            {property.status === 'For Rent' ? `${formatCurrency(property.price)}/mo` : formatCurrency(property.price)}
          </span>
        </div>
        <div className="flex h-full flex-col" style={{ padding: '20px' }}>
          <h3 className="font-heading text-primary" style={{ fontSize: '18px', fontWeight: 600 }}>
            {property.address}
          </h3>
          <p className="mt-2" style={{ fontSize: '14px', color: tokens.colors.muted }}>
            {property.city}
          </p>
          <PropertySpecs
            baths={property.baths}
            beds={property.beds}
            className="mt-6"
            sqft={property.sqft}
          />
          <Divider className="my-6" />
          <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              caps={false}
              fullWidth
              onClick={() => setDetailsOpen(true)}
              size="md"
              variant="secondary"
            >
              View Details
            </Button>
            <Button caps={false} fullWidth onClick={() => askAboutProperty(property)} size="md" variant="primary">
              Ask AI About This
            </Button>
          </div>
        </div>
        {detailsOpen ? (
          <div className="absolute inset-0 z-10 flex flex-col bg-surface">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.08em] text-textSecondary">Property Details</div>
                <div className="font-heading text-lg font-semibold text-primary">{property.address}</div>
                <div className="text-sm text-textSecondary">{property.city}</div>
              </div>
              <Button
                caps={false}
                onClick={() => setDetailsOpen(false)}
                size="sm"
                variant="secondary"
              >
                Close
              </Button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm text-textSecondary">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Price</div>
                  <div className="text-base font-semibold text-primary">
                    {property.status === 'For Rent' ? `${formatCurrency(property.price)}/mo` : formatCurrency(property.price)}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Status</div>
                  <div className="text-base font-semibold text-primary">{property.status}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Beds</div>
                  <div className="text-base font-semibold text-primary">{property.beds}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Baths</div>
                  <div className="text-base font-semibold text-primary">{property.baths}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Sq Ft</div>
                  <div className="text-base font-semibold text-primary">{property.sqft}</div>
                </div>
                {property.yearBuilt ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Year Built</div>
                    <div className="text-base font-semibold text-primary">{property.yearBuilt}</div>
                  </div>
                ) : null}
                {property.type ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Type</div>
                    <div className="text-base font-semibold text-primary">{property.type}</div>
                  </div>
                ) : null}
                {property.garage ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Garage</div>
                    <div className="text-base font-semibold text-primary">{property.garage}</div>
                  </div>
                ) : null}
                {property.lotSize ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Lot Size</div>
                    <div className="text-base font-semibold text-primary">{property.lotSize}</div>
                  </div>
                ) : null}
                {property.hoa ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">HOA</div>
                    <div className="text-base font-semibold text-primary">{property.hoa}</div>
                  </div>
                ) : null}
                {typeof property.petFriendly === 'boolean' ? (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Pet Friendly</div>
                    <div className="text-base font-semibold text-primary">{property.petFriendly ? 'Yes' : 'No'}</div>
                  </div>
                ) : null}
              </div>
              {property.features?.length ? (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Highlights</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {property.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              {property.schools?.length ? (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Nearby Schools</div>
                  <ul className="mt-2 space-y-1 text-sm text-primary">
                    {property.schools.map((school) => (
                      <li key={school}>{school}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {property.openHouse ? (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-textSecondary">Open House</div>
                  <div className="text-base font-semibold text-primary">{property.openHouse}</div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </Card>
    </motion.div>
  );
}

PropertyCard.propTypes = {
  property: PropTypes.shape({
    id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    address: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    beds: PropTypes.number.isRequired,
    baths: PropTypes.number.isRequired,
    sqft: PropTypes.number.isRequired,
    status: PropTypes.string.isRequired,
    tag: PropTypes.string,
  }).isRequired,
  className: PropTypes.string,
};

export default PropertyCard;
