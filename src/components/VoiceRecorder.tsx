import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Mic, Square, Trash2, Send } from 'lucide-react';
import { generateMockWaveform } from '../data/voiceMessages';

type VoiceRecorderProps = {
  onSend: (duration: number, waveformData: number[]) => void;
  onCancel: () => void;
};

export function VoiceRecorder({ onSend, onCancel }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const timerRef = useRef<NodeJS.Timeout>();
  const animationRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isRecording) {
      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 0.1);
      }, 100);

      // Animate waveform
      animationRef.current = setInterval(() => {
        setWaveformData(prev => [...prev, Math.random() * 100]);
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) clearInterval(animationRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) clearInterval(animationRef.current);
    };
  }, [isRecording]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setDuration(0);
    setWaveformData([]);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  const handleSend = () => {
    const finalWaveform = generateMockWaveform(duration);
    onSend(duration, finalWaveform);
  };

  const handleCancel = () => {
    setIsRecording(false);
    setDuration(0);
    setWaveformData([]);
    onCancel();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isRecording && duration === 0) {
    return (
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
              <Mic className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Send a voice message</p>
              <p className="text-white/60 text-xs">Tap to start recording</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleCancel}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 rounded-2xl px-4"
            >
              Cancel
            </Button>
            <Button
              onClick={handleStartRecording}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-4"
            >
              <Mic className="w-4 h-4 mr-2" />
              Record
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="backdrop-blur-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-4">
      <div className="space-y-4">
        {/* Recording Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isRecording && (
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            )}
            <span className="text-white font-mono font-bold text-lg">
              {formatDuration(duration)}
            </span>
          </div>
          <span className="text-white/60 text-sm">
            {isRecording ? 'Recording...' : 'Preview'}
          </span>
        </div>

        {/* Waveform Visualization */}
        <div className="h-20 flex items-center gap-1 px-2">
          {waveformData.slice(-50).map((amplitude, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-purple-500 to-cyan-500 rounded-full min-w-[2px]"
              style={{
                height: `${Math.max(4, amplitude)}%`,
                opacity: 0.3 + (amplitude / 100) * 0.7,
              }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <Button
            onClick={handleCancel}
            variant="outline"
            className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
          
          {isRecording ? (
            <Button
              onClick={handleStopRecording}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
          ) : (
            <Button
              onClick={handleSend}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl"
            >
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
