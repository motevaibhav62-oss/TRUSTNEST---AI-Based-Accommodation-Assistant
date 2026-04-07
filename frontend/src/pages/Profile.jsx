import { motion } from 'framer-motion';
import { User, Heart } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import usePropertyStore from '@/store/propertyStore';
import PropertyCard from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { toast } from 'sonner';

const Profile = () => {
  const { user, updateUser } = useAuthStore();
  const { savedProperties } = usePropertyStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2" data-testid="profile-title">
            Profile
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Manage your account settings and preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <h2 className="text-xl font-semibold" data-testid="profile-name">{user?.name}</h2>
                <p className="text-sm text-muted-foreground" data-testid="profile-email">{user?.email}</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mt-2" data-testid="profile-role">
                  {user?.role === 'owner' ? 'Property Owner' : 'User'}
                </span>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      data-testid="profile-name-input"
                      className="rounded-xl mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      data-testid="profile-email-input"
                      className="rounded-xl mt-1"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave} data-testid="profile-save-btn" className="flex-1 rounded-full">
                      Save
                    </Button>
                    <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1 rounded-full">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button onClick={() => setIsEditing(true)} data-testid="profile-edit-btn" className="w-full rounded-full">
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <Heart className="h-5 w-5 text-red-500" />
                <h2 className="text-xl font-semibold" data-testid="saved-properties-section-title">Saved Properties</h2>
              </div>

              {savedProperties.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">You haven't saved any properties yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="saved-properties-grid">
                  {savedProperties.map((property, idx) => (
                    <PropertyCard key={property.id} property={property} index={idx} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;