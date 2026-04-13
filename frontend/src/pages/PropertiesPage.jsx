import { useMemo, useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import FilterBar from '../components/property/FilterBar';
import PropertyGrid from '../components/property/PropertyGrid';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import { useToast } from '../components/ui/ToastProvider';
import { mockProperties } from '../data/mockProperties';

export function PropertiesPage() {
  const { showToast } = useToast();
  const [filters, setFilters] = useState({
    type: '',
    price: '',
    beds: '',
    baths: '',
    status: '',
  });
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (event) => {
    setFilters((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleClear = () => {
    setFilters({
      type: '',
      price: '',
      beds: '',
      baths: '',
      status: '',
    });
  };

  const handleApply = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
    }, 800);
  };

  const sortedProperties = useMemo(() => {
    const sorted = [...mockProperties];
    if (sort === 'price-high') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === 'price-low') {
      sorted.sort((a, b) => a.price - b.price);
    }
    return sorted;
  }, [sort]);

  return (
    <PageWrapper>
      <section className="section-shell bg-background">
        <div className="container space-y-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Available Properties"
              subtitle="Showing curated listings across Dallas, TX."
              title="Discover the Prestige Collection"
            />
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">
              Sort by
              <div className="min-w-[160px]">
                <Select
                  onChange={(event) => setSort(event.target.value)}
                  options={[
                    { value: 'newest', label: 'Newest' },
                    { value: 'price-high', label: 'Price: High to Low' },
                    { value: 'price-low', label: 'Price: Low to High' },
                  ]}
                  value={sort}
                />
              </div>
            </div>
          </div>
          <FilterBar
            filters={filters}
            loading={loading}
            onApply={handleApply}
            onChange={handleChange}
            onClear={handleClear}
          />
          <PropertyGrid properties={sortedProperties} />
          <div className="flex items-center justify-center gap-2 pt-10 text-sm font-semibold text-primary">
            <Button
              caps={false}
              className="min-w-12"
              onClick={() => showToast('Showing page 1')}
              size="sm"
              variant="secondary"
            >
              1
            </Button>
            <Button
              caps={false}
              className="min-w-12"
              onClick={() => showToast('Showing page 2')}
              size="sm"
              variant="secondary"
            >
              2
            </Button>
            <Button
              caps={false}
              className="min-w-12"
              onClick={() => showToast('Showing page 3')}
              size="sm"
              variant="secondary"
            >
              3
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

export default PropertiesPage;
