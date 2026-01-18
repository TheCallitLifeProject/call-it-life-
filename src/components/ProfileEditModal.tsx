import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Camera, X, Upload } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { PhotoUploader } from './PhotoUploader';

type ProfileEditModalProps = {
  currentData: {
    bio: string;
    age: number;
    location: string;
    profilePhoto?: string;
  };
  onSave: (data: { bio: string; age: number; location: string; profilePhoto?: string }) => void;
  onCancel: () => void;
};

export function ProfileEditModal({ currentData, onSave, onCancel }: ProfileEditModalProps) {
  const [bio, setBio] = useState(currentData.bio || '');
  const [age, setAge] = useState(currentData.age);
  const [location, setLocation] = useState(currentData.location);
  const [profilePhoto, setProfilePhoto] = useState(currentData.profilePhoto);
  const [showPhotoUploader, setShowPhotoUploader] = useState(false);

  const handlePhotoChange = (photoDataUrl: string) => {
    setProfilePhoto(photoDataUrl);
    setShowPhotoUploader(false);
    
    // Immediately save the photo to profile
    onSave({
      bio: bio.trim() || currentData.bio,
      age: age,
      location: location.trim() || currentData.location,
      profilePhoto: photoDataUrl,
    });
    
    toast.success('Profile photo updated!');
  };

  const handleSave = () => {
    if (!bio.trim()) {
      toast.error('Please add a bio');
      return;
    }

    if (age < 18 || age > 100) {
      toast.error('Age must be between 18 and 100');
      return;
    }

    if (!location.trim()) {
      toast.error('Please add a location');
      return;
    }

    onSave({
      bio: bio.trim(),
      age,
      location: location.trim(),
      profilePhoto,
    });
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <div className="w-full max-w-lg backdrop-blur-xl bg-gradient-to-b from-[#1a1a2e]/95 to-[#0a0a14]/95 border border-white/20 rounded-3xl p-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Edit Profile</h2>
            <button
              onClick={onCancel}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Photo Upload */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-3">Profile Photo</label>
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-purple-500/30 to-cyan-500/30 border-2 border-white/20 flex items-center justify-center">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera className="w-10 h-10 text-white/60" />
                  )}
                </div>
                <button
                  onClick={() => setShowPhotoUploader(true)}
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 flex items-center justify-center text-white shadow-lg transition-all"
                >
                  <Upload className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <button
                  onClick={() => setShowPhotoUploader(true)}
                  className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                >
                  {profilePhoto ? 'Change Photo' : 'Upload Photo'}
                </button>
                <p className="text-white/50 text-xs mt-1">
                  Square photo recommended
                </p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">Bio</label>
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell your constellation about yourself..."
              maxLength={300}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-2xl min-h-[100px] resize-none"
            />
            <p className="text-white/40 text-xs mt-1 text-right">{bio.length}/300</p>
          </div>

          {/* Age & Location */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-white font-semibold mb-2">Age</label>
              <Input
                type="number"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 18)}
                min={18}
                max={100}
                className="bg-white/10 border-white/20 text-white rounded-2xl"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Location</label>
              <Input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-2xl"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={onCancel}
              variant="outline"
              className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
      {showPhotoUploader && (
        <PhotoUploader
          currentPhoto={profilePhoto}
          onClose={() => setShowPhotoUploader(false)}
          onPhotoChange={handlePhotoChange}
        />
      )}
    </>
  );
}