import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { properties as basicProperties } from '@/data/properties';
// Rich project details (AED + USD, features, insights, etc.)
import { properties as detailedProperties } from '@/data/properties.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Projects = () => {
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [developerFilter, setDeveloperFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);

  const locations = ['all', ...Array.from(new Set(basicProperties.map(p => p.location)))];
  const developers = ['all', ...Array.from(new Set(basicProperties.map(p => p.developer)))];
  const types = ['all', 'villa', 'penthouse', 'apartment'];

  const filteredProperties = basicProperties.filter(property => {
    const matchesLocation = locationFilter === 'all' || property.location === locationFilter;
    const matchesDeveloper = developerFilter === 'all' || property.developer === developerFilter;
    const matchesType = typeFilter === 'all' || property.type === typeFilter;
    return matchesLocation && matchesDeveloper && matchesType;
  });

  const handleViewDetails = (property: (typeof basicProperties)[number]) => {
    // Match detailed record by name; IDs also align (1-8 vs '1'-'8')
    const detailed = (detailedProperties as any[]).find((p) => p.name === property.name) || null;
    setSelectedProperty(detailed);
  };

  const closeModal = () => setSelectedProperty(null);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-luxury-charcoal mb-6">
            Off-Plan <span className="text-luxury-gold">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Explore our curated collection of Dubai's finest off-plan properties
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>
                    {location === 'all' ? 'All Locations' : location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={developerFilter} onValueChange={setDeveloperFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Developer" />
              </SelectTrigger>
              <SelectContent>
                {developers.map(developer => (
                  <SelectItem key={developer} value={developer}>
                    {developer === 'all' ? 'All Developers' : developer}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                {types.map(type => (
                  <SelectItem key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center ml-auto text-sm text-muted-foreground">
              {filteredProperties.length} properties found
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                No properties match your filters. Try adjusting your search criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-lg bg-background shadow-luxury p-6 sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-4 top-4 text-sm text-muted-foreground hover:text-luxury-charcoal"
            >
              Close
            </button>

            <div className="space-y-4 sm:space-y-6 pr-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Off-Plan Investment</p>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-charcoal mb-1">
                  {selectedProperty.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {selectedProperty.location} · {selectedProperty.developer}
                </p>
              </div>

              {selectedProperty.tagline && (
                <p className="text-lg font-medium text-luxury-charcoal">
                  {selectedProperty.tagline}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-2">
                <div className="p-4 rounded-lg bg-card shadow-sm">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">Price</p>
                  <p className="text-lg font-serif font-bold text-luxury-gold mb-0.5">
                    ${selectedProperty.priceUSD}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    AED {selectedProperty.priceAED}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-card shadow-sm">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">Handover</p>
                  <p className="text-sm font-medium text-luxury-charcoal mb-0.5">
                    {selectedProperty.handover}
                  </p>
                  {selectedProperty.paymentPlan && (
                    <p className="text-xs text-muted-foreground">{selectedProperty.paymentPlan}</p>
                  )}
                </div>
                {selectedProperty.insiderInsight && (
                  <div className="p-4 rounded-lg bg-card shadow-sm">
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">Insider Insight</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {selectedProperty.insiderInsight}
                    </p>
                  </div>
                )}
              </div>

              {selectedProperty.description && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {selectedProperty.description}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.isArray(selectedProperty.features) && selectedProperty.features.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-luxury-charcoal mb-3">Key Features</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                      {selectedProperty.features.map((feat: string) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(selectedProperty.connectivity) && selectedProperty.connectivity.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-luxury-charcoal mb-3">Connectivity</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                      {selectedProperty.connectivity.map((item: string) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="https://wa.me/447353771750"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button
                    type="button"
                    className="w-full rounded-full bg-[#25D366] hover:bg-[#1EB25A] text-white text-sm font-medium px-6 py-3 transition-luxury"
                  >
                    WhatsApp about {selectedProperty.name}
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Projects;
