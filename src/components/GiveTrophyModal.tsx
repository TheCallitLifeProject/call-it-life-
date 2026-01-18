import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { TROPHIES, type TrophyType } from '../data/trophies';
import { X } from 'lucide-react';

type GiveTrophyModalProps = {
  recipientName: string;
  onClose: () => void;
  onSubmit: (trophyType: TrophyType, message: string) => void;
};

export function GiveTrophyModal({ recipientName, onClose, onSubmit }: GiveTrophyModalProps) {
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyType | null>(null);
  const [message, setMessage] = useState('');
  const [step, setStep] = useState<'select' | 'write'>('select');

  const handleTrophySelect = (trophyType: TrophyType) => {
    setSelectedTrophy(trophyType);
    setStep('write');
  };

  const handleBack = () => {
    setStep('select');
    setSelectedTrophy(null);
  };

  const handleSubmit = () => {
    if (selectedTrophy && message.trim()) {
      onSubmit(selectedTrophy, message);
    }
  };

  const trophyArray = Object.values(TROPHIES);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {step === 'select' ? 'Give a Trophy' : 'Write Your Message'}
            </h2>
            <p className="text-white/60 text-sm mt-1">
              {step === 'select' 
                ? `Recognize ${recipientName}'s impact`
                : `Tell ${recipientName} why they earned this`
              }
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'select' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {trophyArray.map((trophy) => (
                <button
                  key={trophy.id}
                  onClick={() => handleTrophySelect(trophy.id)}
                  className="text-left backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl p-5 transition-all group"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div
                      className="w-16 h-16 p-3 rounded-2xl border-2 transition-transform group-hover:scale-110 flex items-center justify-center"
                      style={{
                        backgroundColor: `${trophy.color.primary}20`,
                        borderColor: `${trophy.color.primary}40`,
                      }}
                    >
                      {trophy.iconImage ? (
                        <img 
                          src={trophy.iconImage} 
                          alt={trophy.name}
                          className="w-10 h-10 object-contain"
                        />
                      ) : (
                        <span className="text-3xl">{trophy.icon}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-lg mb-1">
                        {trophy.name}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {trophy.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : selectedTrophy && (
            <div className="space-y-6">
              {/* Selected Trophy Preview */}
              <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-20 h-20 p-4 rounded-2xl border-2 flex items-center justify-center"
                    style={{
                      backgroundColor: `${TROPHIES[selectedTrophy].color.primary}20`,
                      borderColor: `${TROPHIES[selectedTrophy].color.primary}40`,
                    }}
                  >
                    {TROPHIES[selectedTrophy].iconImage ? (
                      <img 
                        src={TROPHIES[selectedTrophy].iconImage} 
                        alt={TROPHIES[selectedTrophy].name}
                        className="w-12 h-12 object-contain"
                      />
                    ) : (
                      <span className="text-4xl">{TROPHIES[selectedTrophy].icon}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">
                      {TROPHIES[selectedTrophy].name}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {TROPHIES[selectedTrophy].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Message Input */}
              <div>
                <label className="block text-white font-semibold mb-3">
                  Why does {recipientName} deserve this trophy?
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Share a specific moment when ${recipientName} made a difference...`}
                  className="min-h-[150px] bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-2xl"
                  autoFocus
                />
                <p className="text-white/50 text-xs mt-2">
                  {recipientName} won't see this message until they upgrade to a paid plan
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10">
          {step === 'write' ? (
            <div className="flex gap-3">
              <Button
                onClick={handleBack}
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
              >
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!message.trim()}
                className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Trophy 🏆
              </Button>
            </div>
          ) : (
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}