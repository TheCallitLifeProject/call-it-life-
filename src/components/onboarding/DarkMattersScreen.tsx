import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Matter } from '../Onboarding';

const PREDEFINED_DARK_MATTERS = [
  { id: 'anxiety', label: 'Anxiety' },
  { id: 'depression', label: 'Depression' },
  { id: 'career-stress', label: 'Career Uncertainty' },
  { id: 'relationships', label: 'Relationship Struggles' },
  { id: 'financial', label: 'Financial Stress' },
  { id: 'loss', label: 'Loss & Grief' },
  { id: 'body-image', label: 'Body Image Issues' },
  { id: 'loneliness', label: 'Loneliness' },
  { id: 'addiction', label: 'Addiction Recovery' },
  { id: 'family', label: 'Family Conflict' },
  { id: 'identity', label: 'Identity & Purpose' },
  { id: 'chronic-illness', label: 'Chronic Illness' },
];

interface DarkMattersScreenProps {
  onNext: (selected: Matter[]) => void;
  onBack: () => void;
}

export function DarkMattersScreen({ onNext, onBack }: DarkMattersScreenProps) {
  const [selectedMatters, setSelectedMatters] = useState<Matter[]>([]);
  const [customMatters, setCustomMatters] = useState<Matter[]>([]);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInput, setCustomInput] = useState('');

  const allMatters = [...PREDEFINED_DARK_MATTERS, ...customMatters];

  const toggleMatter = (matter: Matter) => {
    if (selectedMatters.find(m => m.id === matter.id)) {
      setSelectedMatters(selectedMatters.filter(m => m.id !== matter.id));
    } else if (selectedMatters.length < 5) {
      setSelectedMatters([...selectedMatters, matter]);
    }
  };

  const addCustomMatter = () => {
    if (customInput.trim() && selectedMatters.length < 5) {
      const newMatter: Matter = {
        id: `custom-${Date.now()}`,
        label: customInput.trim(),
        isCustom: true,
      };
      setCustomMatters([...customMatters, newMatter]);
      setSelectedMatters([...selectedMatters, newMatter]);
      setCustomInput('');
      setShowCustomInput(false);
    }
  };

  const handleContinue = () => {
    if (selectedMatters.length >= 3) {
      onNext(selectedMatters);
    }
  };

  const isSelected = (matter: Matter) => 
    selectedMatters.some(m => m.id === matter.id);

  const canContinue = selectedMatters.length >= 3 && selectedMatters.length <= 5;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-purple-700/20 border-2 border-purple-500/30 flex items-center justify-center text-3xl"
          >
            🌑
          </motion.div>
          <h2 className="text-white text-3xl font-['Onest:Bold',sans-serif]">
            Your Dark Matters
          </h2>
          <p className="text-white/60 text-base font-['Geist:Regular',sans-serif] max-w-md mx-auto">
            Select 3-5 struggles or challenges you're navigating. Vulnerability is strength here.
          </p>
        </div>

        {/* Selection counter */}
        <div className="text-center">
          <p className="text-white/70 text-sm font-['Geist:Medium',sans-serif]">
            Selected: <span className={`${canContinue ? 'text-[#C391F3]' : 'text-white'}`}>
              {selectedMatters.length}
            </span> / 5
            {selectedMatters.length < 3 && (
              <span className="text-white/50 ml-2">(minimum 3)</span>
            )}
          </p>
        </div>

        {/* Matters Grid */}
        <div className="flex flex-wrap gap-3 justify-center">
          <AnimatePresence>
            {allMatters.map((matter) => (
              <motion.button
                key={matter.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleMatter(matter)}
                disabled={!isSelected(matter) && selectedMatters.length >= 5}
                className={`px-4 py-3 rounded-full font-['Geist:Medium',sans-serif] text-sm transition-all duration-200 ${
                  isSelected(matter)
                    ? 'bg-gradient-to-r from-purple-500 to-purple-700 text-white shadow-lg'
                    : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
                } ${!isSelected(matter) && selectedMatters.length >= 5 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                {matter.label}
                {matter.isCustom && (
                  <span className="ml-1 text-xs opacity-70">✨</span>
                )}
              </motion.button>
            ))}
          </AnimatePresence>

          {/* Add Custom Button */}
          {!showCustomInput && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCustomInput(true)}
              disabled={selectedMatters.length >= 5}
              className={`px-4 py-3 rounded-full font-['Geist:Medium',sans-serif] text-sm transition-all duration-200 border-2 border-dashed ${
                selectedMatters.length >= 5
                  ? 'border-white/10 text-white/30 cursor-not-allowed'
                  : 'border-white/30 text-white/60 hover:border-[#C391F3] hover:text-[#C391F3]'
              }`}
            >
              <Plus className="inline-block w-4 h-4 mr-1" />
              Add your own
            </motion.button>
          )}
        </div>

        {/* Custom Input */}
        <AnimatePresence>
          {showCustomInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustomMatter()}
                  placeholder="Type your matter..."
                  maxLength={50}
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-3 text-white placeholder:text-white/40 font-['Geist:Regular',sans-serif] text-sm focus:outline-none focus:border-[#C391F3] transition-colors"
                  autoFocus
                />
                <button
                  onClick={addCustomMatter}
                  disabled={!customInput.trim() || selectedMatters.length >= 5}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] text-white font-['Geist:Medium',sans-serif] text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg transition-shadow"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomInput('');
                  }}
                  className="px-4 py-3 rounded-full bg-white/10 text-white/60 hover:bg-white/15 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-white/40 text-xs font-['Geist:Regular',sans-serif] text-center">
                Your custom matter will be added to help others express themselves too
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-full bg-white/10 text-white font-['Geist:Medium',sans-serif] hover:bg-white/15 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            disabled={!canContinue}
            className={`flex-1 py-3 px-8 rounded-full font-['Geist:Bold',sans-serif] tracking-tight transition-all duration-300 ${
              canContinue
                ? 'bg-gradient-to-r from-[#C391F3] to-[#277FA7] text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
                : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>
      </motion.div>
    </div>
  );
}