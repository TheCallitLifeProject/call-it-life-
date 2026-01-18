import { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { Button } from './ui/button';
import { ImageCropModal } from './ImageCropModal';

type PhotoUploaderProps = {
  currentPhoto?: string;
  onPhotoChange: (photoDataUrl: string) => void;
  onClose: () => void;
};

export function PhotoUploader({ currentPhoto, onPhotoChange, onClose }: PhotoUploaderProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showCropModal, setShowCropModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setShowCropModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-[#0a0e27]/95 backdrop-blur-md z-50 flex items-center justify-center p-6">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl max-w-2xl w-full p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Upload Profile Photo</h2>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Current Photo */}
            {currentPhoto && (
              <div className="text-center">
                <p className="text-white/60 text-sm mb-3">Current Photo</p>
                <img
                  src={currentPhoto}
                  alt="Current profile"
                  className="w-32 h-32 rounded-full mx-auto object-cover border-2 border-white/20"
                />
              </div>
            )}

            {/* Upload Options */}
            <div className="space-y-4">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full backdrop-blur-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-2 border-dashed border-purple-400/40 hover:border-purple-400/60 rounded-3xl p-12 transition-all group"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Choose a photo</p>
                    <p className="text-white/60 text-sm">
                      Click to browse or drag and drop
                    </p>
                  </div>
                </div>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Crop Modal */}
      {showCropModal && selectedImage && (
        <ImageCropModal
          imageUrl={selectedImage}
          onCrop={(croppedImageUrl) => {
            onPhotoChange(croppedImageUrl);
            setShowCropModal(false);
            setSelectedImage(null);
            onClose(); // Close the PhotoUploader modal too
          }}
          onCancel={() => {
            setShowCropModal(false);
            setSelectedImage(null);
          }}
        />
      )}
    </>
  );
}