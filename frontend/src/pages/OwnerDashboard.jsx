import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { propertyAPI } from '@/services/api';
import useAuthStore from '@/store/authStore';
import PropertyCard from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const OwnerDashboard = () => {
  const { user } = useAuthStore();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    city: '',
    price: '',
    property_type: 'Apartment',
    bedrooms: '',
    bathrooms: '',
    area: '',
    amenities: '',
    images: '',
    owner_name: user?.name || '',
    owner_email: user?.email || '',
    owner_phone: '',
  });

  useEffect(() => {
    if (user?.id) {
      loadProperties();
    }
  }, [user]);

  const loadProperties = async () => {
    try {
      const response = await propertyAPI.getOwnerProperties(user.id);
      setProperties(response.data);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        area: parseFloat(formData.area),
        amenities: formData.amenities.split(',').map(a => a.trim()).filter(Boolean),
        images: formData.images.split(',').map(i => i.trim()).filter(Boolean),
      };
      await propertyAPI.create(submitData);
      toast.success('Property added successfully!');
      setIsDialogOpen(false);
      loadProperties();
      setFormData({
        title: '',
        description: '',
        location: '',
        city: '',
        price: '',
        property_type: 'Apartment',
        bedrooms: '',
        bathrooms: '',
        area: '',
        amenities: '',
        images: '',
        owner_name: user?.name || '',
        owner_email: user?.email || '',
        owner_phone: '',
      });
    } catch (error) {
      toast.error('Failed to add property');
    }
  };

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
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2" data-testid="owner-dashboard-title">
                My Listings
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                Manage your property listings
              </p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="add-property-btn" className="rounded-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Property
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle data-testid="add-property-dialog-title">Add New Property</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4" data-testid="add-property-form">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      data-testid="property-title-input"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      data-testid="property-description-input"
                      required
                      className="rounded-xl"
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="location">Address</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        data-testid="property-location-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        data-testid="property-city-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price (per month)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        data-testid="property-price-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="property_type">Property Type</Label>
                      <Select value={formData.property_type} onValueChange={(val) => handleInputChange('property_type', val)}>
                        <SelectTrigger data-testid="property-type-select" className="rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Apartment">Apartment</SelectItem>
                          <SelectItem value="House">House</SelectItem>
                          <SelectItem value="Studio">Studio</SelectItem>
                          <SelectItem value="Condo">Condo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="bedrooms">Bedrooms</Label>
                      <Input
                        id="bedrooms"
                        type="number"
                        value={formData.bedrooms}
                        onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                        data-testid="property-bedrooms-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Input
                        id="bathrooms"
                        type="number"
                        value={formData.bathrooms}
                        onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                        data-testid="property-bathrooms-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="area">Area (sqft)</Label>
                      <Input
                        id="area"
                        type="number"
                        value={formData.area}
                        onChange={(e) => handleInputChange('area', e.target.value)}
                        data-testid="property-area-input"
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="amenities">Amenities (comma-separated)</Label>
                    <Input
                      id="amenities"
                      value={formData.amenities}
                      onChange={(e) => handleInputChange('amenities', e.target.value)}
                      data-testid="property-amenities-input"
                      placeholder="WiFi, Parking, Gym, Pool"
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="images">Image URLs (comma-separated)</Label>
                    <Textarea
                      id="images"
                      value={formData.images}
                      onChange={(e) => handleInputChange('images', e.target.value)}
                      data-testid="property-images-input"
                      placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                      className="rounded-xl"
                      rows={2}
                    />
                  </div>
                  <div>
                    <Label htmlFor="owner_phone">Contact Phone</Label>
                    <Input
                      id="owner_phone"
                      value={formData.owner_phone}
                      onChange={(e) => handleInputChange('owner_phone', e.target.value)}
                      data-testid="property-phone-input"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <Button type="submit" data-testid="property-submit-btn" className="w-full rounded-full">
                    Add Property
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {loading ? (
          <p className="text-center text-muted-foreground">Loading...</p>
        ) : properties.length === 0 ? (
          <div className="text-center py-20" data-testid="no-properties-message">
            <p className="text-muted-foreground text-lg mb-4">You haven't added any properties yet</p>
            <Button onClick={() => setIsDialogOpen(true)} className="rounded-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Property
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="owner-properties-grid">
            {properties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;