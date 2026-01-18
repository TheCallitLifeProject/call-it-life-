import { useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface VoiceMessageBubbleProps {
  duration: string;
  timestamp: string;
  sender: 'me' | 'them';
  senderName?: string;
  isRead?: boolean;
}

// Simple waveform visualization component
function Waveform({ isPlaying, sender }: { isPlaying: boolean; sender: 'me' | 'them' }) {
  // Generate random waveform bars
  const bars = Array.from({ length: 40 }, () => Math.random() * 24 + 8);
  
  return (
    <div className="flex items-center gap-[2px] h-8">
      {bars.map((height, i) => (
        <div
          key={i}
          className="w-[2px] rounded-full transition-all duration-200"
          style={{
            height: `${height}px`,
            backgroundColor: isPlaying 
              ? sender === 'me' 
                ? '#C391F3' 
                : '#ffffff'
              : 'rgba(255, 255, 255, 0.2)',
          }}
        />
      ))}
    </div>
  );
}

export function VoiceMessageBubble({ 
  duration, 
  timestamp, 
  sender, 
  senderName,
  isRead = false 
}: VoiceMessageBubbleProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control actual audio playback
    if (!isPlaying) {
      setTimeout(() => setIsPlaying(false), 3000); // Auto-stop after 3s for demo
    }
  };

  return (
    <div className={`flex ${sender === 'me' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className="max-w-[85%] flex flex-col gap-1">
        {/* Voice message bubble */}
        <div className={`backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[92px] px-2 py-[11px] flex items-center gap-3 ${sender === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Play button */}
          <button
            onClick={handlePlayPause}
            className="flex-shrink-0 size-10 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white fill-white" />
            ) : (
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            )}
          </button>

          {/* Waveform */}
          <div className="flex-1 min-w-[140px] max-w-[200px]">
            <Waveform isPlaying={isPlaying} sender={sender} />
          </div>

          {/* Duration */}
          <span className="font-['Onest:Medium',sans-serif] font-medium text-[14px] text-white tracking-[-0.28px] pr-2">
            {duration}
          </span>
        </div>

        {/* Timestamp and sender info */}
        <div className={`flex items-center gap-1.5 px-2 ${sender === 'me' ? 'justify-end' : 'justify-start'}`}>
          <span className="font-['Onest:Regular',sans-serif] text-[12px] text-white/60 tracking-[-0.36px]">
            {timestamp} • {sender === 'me' ? 'You' : senderName}
          </span>
          {sender === 'me' && isRead && (
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <path d="M5.54167 9.5L8.625 12.5833L13.4583 6.41667" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10.2917 9.5L13.375 12.5833" stroke="#36B088" strokeWidth="1.58333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
