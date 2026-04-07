import { motion } from 'framer-motion';
import { X, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import usePropertyStore from '@/store/propertyStore';
import { Button } from '@/components/ui/button';
import ScoreBadge from '@/components/ScoreBadge';
import { useState, useEffect } from 'react';
import { propertyAPI } from '@/services/api';

const Compare = () => {
  const { compareList, removeFromCompare, clearCompare } = usePropertyStore();
  const [scoresMap, setScoresMap] = useState({});

  useEffect(() => {
    loadScores();
  }, [compareList]);

  const loadScores = async () => {
    const scores = {};
    for (const property of compareList) {
      try {
        const response = await propertyAPI.getAIScores(property.id);
        scores[property.id] = response.data;
      } catch (error) {
        console.error('Error loading scores:', error);
      }
    }
    setScoresMap(scores);
  };

  if (compareList.length === 0) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" data-testid="compare-empty-title">No Properties to Compare</h1>
          <p className="text-muted-foreground mb-6">Add properties from search results or property details to compare them.</p>
          <Button onClick={() => window.location.href = '/search'} className="rounded-full">Browse Properties</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2" data-testid="compare-title">
                Compare Properties
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                Side-by-side comparison of {compareList.length} properties
              </p>
            </div>
            {compareList.length > 0 && (
              <Button 
                onClick={clearCompare}
                data-testid="clear-compare-btn"
                variant="outline" 
                className="rounded-full"
              >
                Clear All
              </Button>
            )}
          </div>
        </motion.div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse" data-testid="compare-table">
            <thead>
              <tr>
                <th className="text-left p-4 border-b border-border bg-muted/50 rounded-tl-2xl">Feature</th>
                {compareList.map((property) => (
                  <th key={property.id} className="p-4 border-b border-border bg-muted/50 relative">
                    <button
                      onClick={() => removeFromCompare(property.id)}
                      data-testid={`remove-compare-${property.id}`}
                      className="absolute top-2 right-2 p-1 rounded-full hover:bg-background transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border-b border-border font-medium">Image</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    <img
                      src={property.images?.[0] || 'https://images.unsplash.com/photo-1757439402190-99b73ac8e807?w=400'}
                      alt={property.title}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Title</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border" data-testid={`compare-title-${property.id}`}>
                    {property.title}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Location</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-4 w-4" />
                      {property.city}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Price</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border" data-testid={`compare-price-${property.id}`}>
                    <span className="text-lg font-bold" style={{ fontFamily: 'Chivo Mono' }}>
                      ${property.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Type</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    {property.property_type}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Bedrooms</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      {property.bedrooms}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Bathrooms</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {property.bathrooms}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Area</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    <div className="flex items-center gap-1">
                      <Maximize className="h-4 w-4" />
                      {property.area} sqft
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Livability Score</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    {scoresMap[property.id] ? (
                      <ScoreBadge score={scoresMap[property.id].livability_score} />
                    ) : (
                      <span className="text-sm text-muted-foreground">Loading...</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 border-b border-border font-medium">Trust Score</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4 border-b border-border">
                    {scoresMap[property.id] ? (
                      <ScoreBadge score={scoresMap[property.id].trust_score} />
                    ) : (
                      <span className="text-sm text-muted-foreground">Loading...</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium">Price Fairness</td>
                {compareList.map((property) => (
                  <td key={property.id} className="p-4">
                    {scoresMap[property.id] ? (
                      <ScoreBadge score={scoresMap[property.id].price_fairness} />
                    ) : (
                      <span className="text-sm text-muted-foreground">Loading...</span>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Compare;