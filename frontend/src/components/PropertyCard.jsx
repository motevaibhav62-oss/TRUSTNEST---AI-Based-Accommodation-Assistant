import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Maximize, Heart, GitCompare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import usePropertyStore from '@/store/propertyStore';

const PropertyCard = ({ property, index = 0 }) => {
  const { addToCompare, toggleSaved, savedProperties } = usePropertyStore();
  const isSaved = savedProperties.find(p => p.id === property.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      data-testid="property-card"
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300"
    >
      <div className="relative">
        <Link to={`/property/${property.id}`} data-testid="property-card-link">
          <img
            src={property.images?.[0] || 'https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=600'}
            alt={property.title}
            className="w-full h-56 object-cover"
          />
        </Link>
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => toggleSaved(property)}
            data-testid="property-card-save-btn"
            className="p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-red-500 text-red-500' : 'text-foreground'}`} />
          </button>
          <button
            onClick={() => addToCompare(property)}
            data-testid="property-card-compare-btn"
            className="p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
          >
            <GitCompare className="h-4 w-4 text-foreground" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-foreground">
            {property.property_type}
          </span>
        </div>
      </div>

      <div className="p-6">
        <Link to={`/property/${property.id}`}>
          <h3 className="text-xl font-semibold mb-2 line-clamp-1 hover:text-primary transition-colors" data-testid="property-card-title">
            {property.title}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="h-4 w-4" />
          <span className="line-clamp-1" data-testid="property-card-location">{property.location}, {property.city}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4" />
            <span>{property.area} sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <span className="text-2xl font-bold" style={{ fontFamily: 'Chivo Mono' }} data-testid="property-card-price">
              ${property.price.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
          <Link to={`/property/${property.id}`}>
            <Button size="sm" className="rounded-full" data-testid="property-card-view-btn">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;