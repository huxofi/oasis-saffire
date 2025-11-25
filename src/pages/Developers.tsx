import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { properties } from '@/data/properties';

const Developers = () => {
  const developers = Array.from(new Set(properties.map(p => p.developer)));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-luxury-charcoal mb-6">
            Our <span className="text-luxury-gold">Developers</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Partnering with Dubai's most prestigious property developers
          </p>
        </div>
      </section>

      {/* Developers Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {developers.map((developer) => {
              const developerProperties = properties.filter(p => p.developer === developer);
              return (
                <div key={developer} className="bg-card rounded-lg p-8 shadow-luxury hover:shadow-xl transition-luxury">
                  <h3 className="text-2xl font-serif font-bold text-luxury-charcoal mb-4">
                    {developer}
                  </h3>
                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-luxury-gold">{developerProperties.length}</span> properties available
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h4 className="text-sm font-semibold text-luxury-charcoal mb-2">Properties:</h4>
                    <ul className="space-y-1">
                      {developerProperties.map((prop) => (
                        <li key={prop.id} className="text-sm text-muted-foreground">
                          • {prop.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Developers;
