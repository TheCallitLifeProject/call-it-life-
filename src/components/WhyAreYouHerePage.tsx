import { useState, useEffect } from 'react';
import { GripVertical, Camera, Upload, X } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './Logo';
import { ImageCropModal } from './ImageCropModal';

export type WhyAreYouHereReason = 'dating' | 'friends' | 'safeSpace' | 'networking';

export interface WhyAreYouHereData {
  response: string;
  rankings: WhyAreYouHereReason[];
  name: string;
  age: number;
  sex: string;
  location: string;
  profilePhoto?: string;
}

export const REASON_LABELS: Record<WhyAreYouHereReason, string> = {
  dating: 'Dating',
  friends: 'Friends',
  safeSpace: 'Safe Space',
  networking: 'Networking'
};

interface WhyAreYouHerePageProps {
  onBack: () => void;
  onNext?: (data: WhyAreYouHereData) => void;
  onSave?: (data: WhyAreYouHereData) => void;
  initialData?: WhyAreYouHereData;
}

export function WhyAreYouHerePage({ onBack, onNext, onSave, initialData }: WhyAreYouHerePageProps) {
  const [response, setResponse] = useState(initialData?.response || '');
  const [rankings, setRankings] = useState<WhyAreYouHereReason[]>(
    initialData?.rankings || ['dating', 'friends', 'safeSpace', 'networking']
  );
  const [name, setName] = useState(initialData?.name || '');
  const [age, setAge] = useState(initialData?.age || 25);
  const [sex, setSex] = useState(initialData?.sex || 'Male');
  const [location, setLocation] = useState(initialData?.location || '');
  const [profilePhoto, setProfilePhoto] = useState(initialData?.profilePhoto || '');
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [croppedImage, setCroppedImage] = useState('');

  useEffect(() => {
    const currentData = localStorage.getItem('whyAreYouHere');
    if (currentData && !initialData) {
      const parsed = JSON.parse(currentData);
      setResponse(parsed.response || '');
      setRankings(parsed.rankings || ['dating', 'friends', 'safeSpace', 'networking']);
      setName(parsed.name || '');
      setAge(parsed.age || 25);
      setSex(parsed.sex || 'Male');
      setLocation(parsed.location || '');
      setProfilePhoto(parsed.profilePhoto || '');
    }
  }, [initialData]);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newRankings = [...rankings];
    const draggedItem = newRankings[draggedIndex];
    newRankings.splice(draggedIndex, 1);
    newRankings.splice(index, 0, draggedItem);
    
    setRankings(newRankings);
    setDraggedIndex(index);
    setHasChanges(true);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        setHasChanges(true);
        setIsCropModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setProfilePhoto('');
    setHasChanges(true);
  };

  const handleSave = () => {
    const data: WhyAreYouHereData = { response, rankings, name, age, sex, location, profilePhoto };
    localStorage.setItem('whyAreYouHere', JSON.stringify(data));
    onSave?.(data);
    onBack();
  };

  const handleNext = () => {
    const data: WhyAreYouHereData = { response, rankings, name, age, sex, location, profilePhoto };
    localStorage.setItem('whyAreYouHere', JSON.stringify(data));
    onNext?.(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#151b3d] to-[#0a0e27] text-white pb-20">
      {/* Header with Logo */}
      <div className="flex justify-center pt-8 pb-4">
        <Logo size="sm" showText={false} />
      </div>

      <div className="p-6 space-y-8 max-w-2xl mx-auto">
        {/* Personal Info Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              About you
            </h2>
            <p className="text-white/60 text-sm">
              Let's start with some basic information
            </p>
          </div>

          {/* Name */}
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setHasChanges(true);
              }}
              placeholder="Your name"
              className="w-full p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
            />
          </div>

          {/* Age and Sex */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Age
              </label>
              <select
                value={age}
                onChange={(e) => {
                  setAge(Number(e.target.value));
                  setHasChanges(true);
                }}
                className="w-full p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent appearance-none cursor-pointer"
              >
                {Array.from({ length: 83 }, (_, i) => i + 18).map(n => (
                  <option key={n} value={n} className="bg-[#1a1a1a] text-white">{n}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Sex
              </label>
              <select
                value={sex}
                onChange={(e) => {
                  setSex(e.target.value);
                  setHasChanges(true);
                }}
                className="w-full p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent appearance-none cursor-pointer"
              >
                <option value="Male" className="bg-[#1a1a1a] text-white">Male</option>
                <option value="Female" className="bg-[#1a1a1a] text-white">Female</option>
                <option value="Non-binary" className="bg-[#1a1a1a] text-white">Non-binary</option>
                <option value="Prefer not to say" className="bg-[#1a1a1a] text-white">Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setHasChanges(true);
              }}
              placeholder="City, State"
              className="w-full p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
            />
          </div>

          {/* Profile Photo */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Profile Photo
            </h2>
            <p className="text-white/60 text-sm">
              Add a photo to make your profile more personal
            </p>
          </div>

          <div className="relative">
            {profilePhoto ? (
              <div className="w-full flex items-center justify-center p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                <div className="relative">
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-gradient-to-r from-purple-500 via-blue-500 to-cyan-500"
                  />
                  <button
                    onClick={handleRemovePhoto}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500/90 hover:bg-red-600 flex items-center justify-center text-white transition-colors shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <label className="block w-full h-40 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 cursor-pointer transition-all">
                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                  <Camera className="w-10 h-10 text-white/40" />
                  <span className="text-sm text-white/60">Click to upload photo</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Text Response Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Tell us your story
            </h2>
            <p className="text-white/60 text-sm">
              Share why you're joining this community. Be authentic and vulnerable.
            </p>
          </div>

          <div className="relative">
            <textarea
              value={response}
              onChange={(e) => {
                setResponse(e.target.value);
                setHasChanges(true);
              }}
              placeholder="I'm here because..."
              className="w-full min-h-[200px] p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent resize-none"
              maxLength={500}
            />
            <div className="absolute bottom-3 right-3 text-xs text-white/40">
              {response.length}/500
            </div>
          </div>
        </div>

        {/* Ranking Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Rank your reasons
            </h2>
            <p className="text-white/60 text-sm">
              Drag to reorder from most important (#1) to least important (#4)
            </p>
          </div>

          <div className="space-y-3">
            {rankings.map((reason, index) => (
              <div
                key={reason}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`relative group cursor-grab active:cursor-grabbing transition-all ${
                  draggedIndex === index ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
                }`}
              >
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all">
                  {/* Rank Number */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 p-[2px]">
                    <div className="w-full h-full rounded-full bg-[#0a0e27] flex items-center justify-center">
                      <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Reason Label */}
                  <div className="flex-1">
                    <span className="text-lg font-medium">{REASON_LABELS[reason]}</span>
                  </div>

                  {/* Drag Handle */}
                  <div className="flex-shrink-0 text-white/40 group-hover:text-white/60 transition-colors">
                    <GripVertical className="w-6 h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20">
          <p className="text-sm text-white/70">
            💡 <span className="font-semibold">Your rankings help us understand you better.</span> Other users will see how you've prioritized these reasons when viewing your profile.
          </p>
        </div>

        {/* Buttons */}
        {onNext ? (
          /* Onboarding flow - show Continue button */
          <div className="flex gap-3">
            {onBack && (
              <Button
                onClick={onBack}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl font-semibold"
            >
              Continue
            </Button>
          </div>
        ) : (
          /* Main app flow - show Back to Constellation button */
          <div className="flex gap-3">
            <Button
              onClick={onBack}
              variant="outline"
              className="flex-1 border-white/20 text-white hover:bg-white/10 py-6 text-lg rounded-2xl font-semibold"
            >
              Back to Constellation
            </Button>
            {hasChanges && (
              <Button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl font-semibold"
              >
                Save Changes
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Image Crop Modal */}
      {isCropModalOpen && profilePhoto && (
        <ImageCropModal
          imageUrl={profilePhoto}
          onCrop={(croppedImageUrl) => {
            setProfilePhoto(croppedImageUrl);
            setIsCropModalOpen(false);
            setHasChanges(true);
          }}
          onCancel={() => {
            setProfilePhoto('');
            setIsCropModalOpen(false);
          }}
        />
      )}
    </div>
  );
}