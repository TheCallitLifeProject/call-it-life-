import { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from './ui/button';
import type { VoiceMessage } from '../data/voiceMessages';
import { markVoiceMessageAsPlayed } from '../data/voiceMessages';

type VoiceMessagePlayerProps = {
  voiceMessage: VoiceMessage;
  isSent: boolean;
};

export function VoiceMessagePlayer({ voiceMessage, isSent }: VoiceMessagePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= voiceMessage.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, voiceMessage.duration]);

  const handlePlayPause = () => {
    if (!isPlaying && !voiceMessage.isPlayed && !isSent) {
      markVoiceMessageAsPlayed(voiceMessage.id);
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / voiceMessage.duration) * 100;

  return (
    <div className={`flex items-center gap-3 p-3 rounded-2xl border ${
      isSent
        ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/30'
        : 'bg-white/5 border-white/10'
    }`}>
      {/* Play/Pause Button */}
      <Button
        onClick={handlePlayPause}
        className={`w-10 h-10 rounded-full flex items-center justify-center p-0 ${
          isSent
            ? 'bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600'
            : 'bg-white/10 hover:bg-white/20'
        } text-white`}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5" fill="currentColor" />
        ) : (
          <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
        )}
      </Button>

      {/* Waveform */}
      <div className="flex-1 relative">
        <div className="h-10 flex items-center gap-0.5">
          {voiceMessage.waveformData.map((amplitude, i) => {
            const barProgress = (i / voiceMessage.waveformData.length) * 100;
            const isActive = barProgress <= progress;
            
            return (
              <div
                key={i}
                className={`flex-1 rounded-full transition-colors min-w-[2px] ${
                  isActive
                    ? isSent
                      ? 'bg-gradient-to-t from-purple-400 to-cyan-400'
                      : 'bg-gradient-to-t from-purple-400 to-cyan-400'
                    : 'bg-white/20'
                }`}
                style={{
                  height: `${Math.max(4, amplitude / 2.5)}%`,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Duration */}
      <div className="text-white/80 font-mono text-xs min-w-[40px] text-right">
        {isPlaying ? formatTime(currentTime) : formatTime(voiceMessage.duration)}
      </div>

      {/* Unplayed Indicator */}
      {!voiceMessage.isPlayed && !isSent && (
        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
      )}
    </div>
  );
}
