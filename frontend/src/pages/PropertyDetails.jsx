import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { propertyAPI } from '@/services/api';
import { MapPin, Bed, Bath, Maximize, Mail, Phone, Heart, GitCompare, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CircularProgress from '@/components/CircularProgress';
import ScoreBadge from '@/components/ScoreBadge';
import usePropertyStore from '@/store/propertyStore';
import { Skeleton } from '@/components/ui/skeleton';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [aiScores, setAiScores] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addToCompare, toggleSaved, savedProperties } = usePropertyStore();

  useEffect(() => {
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    try {
      const response = await propertyAPI.getById(id);
      setProperty(response.data);
      
      const scoresResponse = await propertyAPI.getAIScores(id);
      setAiScores(scoresResponse.data);
    } catch (error) {
      console.error('Error loading property:', error);
    } finally {
      setLoading(false);
    }
  };

  const isSaved = savedProperties.find(p => p.id === id);

  const nextImage = () => {
    if (property?.images) {
      setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
    }
  };

  const prevImage = () => {
    if (property?.images) {
      setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Skeleton className="h-96 w-full rounded-2xl mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Skeleton className="h-12 w-3/4 mb-4" />
              <Skeleton className="h-24 w-full" />
            </div>
            <div>
              <Skeleton className="h-48 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <p className="text-muted-foreground">Property not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20" data-testid="property-details-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-8">
            <div className="md:col-span-8 row-span-2 relative rounded-2xl overflow-hidden" data-testid="image-carousel">
              <img
                src={property.images?.[currentImageIndex] || 'https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=800'}
                alt={property.title}
                className="w-full h-96 md:h-[500px] object-cover"
              />
              {property.images && property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    data-testid="carousel-prev-btn"
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    data-testid="carousel-next-btn"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {property.images && property.images.slice(1, 3).map((img, idx) => (
              <div key={idx} className="md:col-span-4 relative rounded-xl overflow-hidden">
                <img
                  src={img}
                  alt={`${property.title} ${idx + 2}`}
                  className="w-full h-full min-h-40 object-cover"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2" data-testid="property-title">
                      {property.title}
                    </h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-5 w-5" />
                      <span data-testid="property-location">{property.location}, {property.city}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => toggleSaved(property)}
                      data-testid="property-save-btn"
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                    >
                      <Heart className={`h-5 w-5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button
                      onClick={() => addToCompare(property)}
                      data-testid="property-compare-btn"
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                    >
                      <GitCompare className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{property.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{property.bathrooms} Bathrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{property.area} sqft</span>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-3xl font-bold" style={{ fontFamily: 'Chivo Mono' }} data-testid="property-price">
                    ${property.price.toLocaleString()}
                  </span>
                  <span className="text-lg text-muted-foreground">/month</span>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4">Description</h2>
                <p className="text-base text-muted-foreground leading-relaxed" data-testid="property-description">
                  {property.description}
                </p>
              </div>

              {property.amenities && property.amenities.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Amenities</h2>
                  <div className="flex flex-wrap gap-2" data-testid="property-amenities">
                    {property.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-muted text-sm rounded-full border border-border"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {aiScores && (
                <div data-testid="ai-scores-section">
                  <h2 className="text-xl font-semibold mb-6">AI Insights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col items-center">
                      <CircularProgress value={aiScores.livability_score} label="Livability Score" />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-sm font-medium text-muted-foreground mb-2">Trust Score</span>
                      <ScoreBadge score={aiScores.trust_score} type="trust" size="lg" />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-sm font-medium text-muted-foreground mb-2">Price Fairness</span>
                      <ScoreBadge score={aiScores.price_fairness} type="price" size="lg" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-6 leading-relaxed" data-testid="ai-reasoning">
                    {aiScores.reasoning}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold mb-4">Owner Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Name</p>
                    <p className="font-medium" data-testid="owner-name">{property.owner_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a href={`mailto:${property.owner_email}`} className="text-sm hover:text-primary transition-colors" data-testid="owner-email">
                        {property.owner_email}
                      </a>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${property.owner_phone}`} className="text-sm hover:text-primary transition-colors" data-testid="owner-phone">
                        {property.owner_phone}
                      </a>
                    </div>
                  </div>
                  <Button className="w-full rounded-full mt-4" data-testid="contact-owner-btn">
                    Contact Owner
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PropertyDetails;