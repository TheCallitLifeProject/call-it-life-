import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { X, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';

type ImageCropModalProps = {
  imageUrl: string;
  onCrop: (croppedImageUrl: string) => void;
  onCancel: () => void;
};

export function ImageCropModal({ imageUrl, onCrop, onCancel }: ImageCropModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImage(img);
      // Center the image initially
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;
        // Calculate scale to fit, but allow room to zoom out much further
        // Use 0.3 initial scale for large images so users can zoom out more
        const fitScale = Math.min(containerWidth / img.width, containerHeight / img.height);
        const initialScale = fitScale * 0.3; // Start zoomed out more for large images
        setScale(initialScale);
        setPosition({
          x: (containerWidth - img.width * initialScale) / 2,
          y: (containerHeight - img.height * initialScale) / 2,
        });
      }
    };
    img.src = imageUrl;
  }, [imageUrl]);

  // Draw on canvas
  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Save context state
    ctx.save();

    // Translate to center for rotation
    const centerX = position.x + (image.width * scale) / 2;
    const centerY = position.y + (image.height * scale) / 2;
    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.translate(-centerX, -centerY);

    // Draw image
    ctx.drawImage(
      image,
      position.x,
      position.y,
      image.width * scale,
      image.height * scale
    );

    // Restore context state
    ctx.restore();

    // Draw crop circle overlay
    ctx.save();
    const circleRadius = Math.min(canvas.width, canvas.height) / 2 - 20;
    const circleCenterX = canvas.width / 2;
    const circleCenterY = canvas.height / 2;

    // Darken everything outside the circle
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Cut out the circle
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, circleRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw circle border
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, circleRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }, [image, scale, position, rotation]);

  // Mouse down handler
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  // Touch start handler
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX - position.x, y: touch.clientY - position.y });
  };

  // Mouse move handler
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  // Touch move handler
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setPosition({
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y,
    });
  };

  // Mouse up handler
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Zoom handlers
  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.1)); // Allow zooming out to 0.1 (10%)
  };

  // Rotation handler
  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  // Crop and save
  const handleCrop = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Create a new canvas for the cropped image
    const cropCanvas = document.createElement('canvas');
    const cropSize = 400; // Output size
    cropCanvas.width = cropSize;
    cropCanvas.height = cropSize;
    const cropCtx = cropCanvas.getContext('2d');
    if (!cropCtx) return;

    // Calculate the crop circle
    const circleRadius = Math.min(canvas.width, canvas.height) / 2 - 20;
    const circleCenterX = canvas.width / 2;
    const circleCenterY = canvas.height / 2;

    // Create circular clipping path
    cropCtx.save();
    cropCtx.beginPath();
    cropCtx.arc(cropSize / 2, cropSize / 2, cropSize / 2, 0, Math.PI * 2);
    cropCtx.closePath();
    cropCtx.clip();

    // Fill with white background
    cropCtx.fillStyle = '#FFFFFF';
    cropCtx.fillRect(0, 0, cropSize, cropSize);

    // Draw the image portion that's in the circle
    if (image) {
      cropCtx.save();
      
      // Calculate scaling factor
      const scaleFactor = cropSize / (circleRadius * 2);
      
      // Calculate source position (in original canvas coordinates)
      const sourceX = circleCenterX - circleRadius;
      const sourceY = circleCenterY - circleRadius;
      const sourceWidth = circleRadius * 2;
      const sourceHeight = circleRadius * 2;

      // Translate to center for rotation
      const centerX = cropSize / 2;
      const centerY = cropSize / 2;
      cropCtx.translate(centerX, centerY);
      cropCtx.rotate((rotation * Math.PI) / 180);
      cropCtx.translate(-centerX, -centerY);

      // Calculate where the image should be drawn
      const imgX = (position.x - sourceX) * scaleFactor;
      const imgY = (position.y - sourceY) * scaleFactor;
      const imgWidth = image.width * scale * scaleFactor;
      const imgHeight = image.height * scale * scaleFactor;

      cropCtx.drawImage(image, imgX, imgY, imgWidth, imgHeight);
      cropCtx.restore();
    }

    cropCtx.restore();

    // Convert to data URL and call onCrop
    const croppedImageUrl = cropCanvas.toDataURL('image/png');
    onCrop(croppedImageUrl);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90">
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white">Crop Your Photo</h2>
            <p className="text-white/60 text-sm mt-1">
              Drag to reposition, use controls to adjust
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Canvas Container */}
        <div className="p-6">
          <div
            ref={containerRef}
            className="relative w-full h-[400px] rounded-2xl bg-black/50 overflow-hidden cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              className="w-full h-full"
            />
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={handleZoomOut}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>

            <div className="flex-1 max-w-xs">
              <div className="text-center text-white/60 text-xs mb-2">
                {Math.round(scale * 100)}%
              </div>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.05"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-cyan-500 [&::-webkit-slider-thumb]:cursor-pointer"
              />
            </div>

            <button
              onClick={handleZoomIn}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>

            <button
              onClick={handleRotate}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors ml-3"
              title="Rotate 90°"
            >
              <RotateCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex gap-3 p-6 border-t border-white/10">
          <Button
            onClick={onCancel}
            variant="outline"
            className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCrop}
            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 font-semibold"
          >
            Crop & Save
          </Button>
        </div>
      </div>
    </div>
  );
}