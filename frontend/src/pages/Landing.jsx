import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, DollarSign, Home as HomeIcon, Shield, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PropertyCard from '@/components/PropertyCard';
import { propertyAPI } from '@/services/api';

const Landing = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [featuredProperties, setFeaturedProperties] = useState([]);

  useEffect(() => {
    loadFeaturedProperties();
  }, []);

  const loadFeaturedProperties = async () => {
    try {
      const response = await propertyAPI.getAll();
      setFeaturedProperties(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error loading properties:', error);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.append('city', location);
    if (budget) params.append('max_price', budget);
    if (propertyType) params.append('property_type', propertyType);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      <section 
        data-testid="hero-section"
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1700166066130-646fd42f83a9?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/40 dark:bg-black/50 backdrop-blur-[2px]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            data-testid="hero-title"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Find Your Perfect Home with
            <span className="block text-primary mt-2">AI-Powered Trust</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground mb-12 leading-relaxed"
          >
            Discover verified accommodations with transparent AI scoring for livability, trust, and fair pricing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            data-testid="search-bar"
            className="bg-white/70 dark:bg-black/60 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl p-6 shadow-lg"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                data-testid="search-location-input"
                className="rounded-xl"
              />
              <Input
                placeholder="Max Budget"
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                data-testid="search-budget-input"
                className="rounded-xl"
              />
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger data-testid="search-type-select" className="rounded-xl">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Apartment">Apartment</SelectItem>
                  <SelectItem value="House">House</SelectItem>
                  <SelectItem value="Studio">Studio</SelectItem>
                  <SelectItem value="Condo">Condo</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={handleSearch}
                data-testid="search-submit-btn"
                size="lg" 
                className="rounded-full w-full"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4" data-testid="how-it-works-title">
            How TrustNest Works
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Our AI analyzes properties to give you transparent, data-driven insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Search,
              title: 'Smart Search',
              description: 'Find properties that match your exact needs with AI-powered filters and recommendations',
            },
            {
              icon: Shield,
              title: 'Trust Scoring',
              description: 'Every property gets a verified trust score based on owner history, reviews, and data validation',
            },
            {
              icon: Zap,
              title: 'Instant Insights',
              description: 'Get livability scores, price fairness analysis, and neighborhood insights in real-time',
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <feature.icon className="h-6 w-6 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {featuredProperties.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4" data-testid="featured-properties-title">
              Featured Properties
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Handpicked accommodations with high trust scores
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="featured-properties-grid">
            {featuredProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-6">
              Ready to Find Your Perfect Home?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of renters who trust our AI-powered platform
            </p>
            <Button 
              onClick={() => navigate('/signup')}
              data-testid="cta-signup-btn"
              size="lg" 
              variant="secondary" 
              className="rounded-full"
            >
              Get Started for Free
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;