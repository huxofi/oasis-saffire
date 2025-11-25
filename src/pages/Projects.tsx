import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { properties } from '@/data/properties';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Projects = () => {
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [developerFilter, setDeveloperFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const locations = ['all', ...Array.from(new Set(properties.map(p => p.location)))];
  const developers = ['all', ...Array.from(new Set(properties.map(p => p.developer)))];
  const types = ['all', 'villa', 'penthouse', 'apartment'];

  const filteredProperties = properties.filter(property => {
    const matchesLocation = locationFilter === 'all' || property.location === locationFilter;
    const matchesDeveloper = developerFilter === 'all' || property.developer === developerFilter;
    const matchesType = typeFilter === 'all' || property.type === typeFilter;
    return matchesLocation && matchesDeveloper && matchesType;
  });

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
              <PropertyCard key={property.id} property={property} />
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

      <Footer />
    </div>
  );
};

export default Projects;
