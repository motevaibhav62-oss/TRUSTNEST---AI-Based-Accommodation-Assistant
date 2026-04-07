import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { propertyAPI } from '@/services/api';
import PropertyCard from '@/components/PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';
import usePropertyStore from '@/store/propertyStore';

const Dashboard = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const { savedProperties } = usePropertyStore();

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const response = await propertyAPI.getAll();
      setProperties(response.data);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4" data-testid="dashboard-title">
            Your Dashboard
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            AI-recommended properties based on your preferences
          </p>
        </motion.div>

        {savedProperties.length > 0 && (
          <section className="mb-16">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-6" data-testid="saved-properties-title">
              Saved Properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {savedProperties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-6" data-testid="recommended-properties-title">
            Recommended for You
          </h2>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-56 w-full rounded-2xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="properties-grid">
              {properties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </div>
          )}

          {!loading && properties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties available at the moment.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;