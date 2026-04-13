import PageWrapper from '../components/layout/PageWrapper';
import SectionHeading from '../components/ui/SectionHeading';
import ContactColumns from '../components/sections/ContactColumns';
import OfficeInfo from '../components/sections/OfficeInfo';
import Card from '../components/ui/Card';

export function ContactPage() {
  return (
    <PageWrapper>
      <section className="section-shell bg-background">
        <div className="container">
          <SectionHeading
            eyebrow="Contact"
            title="Connect with Prestige Realty"
            subtitle="Our concierge team responds in under 15 minutes."
          />
        </div>
      </section>
      <ContactColumns />
      <OfficeInfo />
      <section className="section-shell bg-background">
        <div className="container grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {['Secure Transactions', 'Luxury Specialists', 'Verified Listings'].map((item) => (
            <Card key={item} className="p-8 text-center" shadow={false}>
              <div className="text-xs font-bold uppercase tracking-[0.05em] text-primary">{item}</div>
            </Card>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}

export default ContactPage;
