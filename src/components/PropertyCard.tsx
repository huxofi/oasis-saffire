import { Property } from '@/data/properties';
import { MapPin, Building2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
  onViewDetails?: (property: Property) => void;
}

const PropertyCard = ({ property, onViewDetails }: PropertyCardProps) => {
  const typeLabel = property.type
    ? property.type.charAt(0).toUpperCase() + property.type.slice(1)
    : 'Property';

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-luxury hover:shadow-xl transition-luxury transform hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover transition-luxury group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-luxury-gold text-white px-3 py-1 rounded text-sm font-medium">
          {typeLabel}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-2">
          {property.name}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin size={16} className="mr-2 text-luxury-gold" />
            {property.location}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Building2 size={16} className="mr-2 text-luxury-gold" />
            {property.developer}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar size={16} className="mr-2 text-luxury-gold" />
            Delivery: {property.delivery}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-6">
          <div>
            <p className="text-xs text-muted-foreground">Starting Price</p>
            <p className="text-xl font-serif font-bold text-luxury-gold">{property.price}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white"
            onClick={() => onViewDetails?.(property)}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
