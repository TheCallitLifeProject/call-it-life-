import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { getAllLightMatters, addCustomLightMatter, type Matter } from '../../data/matters';
import { Plus, X, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Logo } from '../Logo';

type LightMattersSelectScreenProps = {
  onComplete: (matters: Matter[]) => void;
  onBack?: () => void;
  initialSelectedMatters?: Matter[];
};

export function LightMattersSelectScreen({ onComplete, onBack, initialSelectedMatters = [] }: LightMattersSelectScreenProps) {
  const [selectedMatters, setSelectedMatters] = useState<Matter[]>(initialSelectedMatters);
  const [customInput, setCustomInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [allMatters, setAllMatters] = useState(getAllLightMatters());

  // Group matters by category
  const categorizedMatters = allMatters.reduce((acc, matter) => {
    const category = matter.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(matter);
    return acc;
  }, {} as Record<string, Matter[]>);

  const toggleMatter = (matter: Matter) => {
    if (selectedMatters.find(m => m.id === matter.id)) {
      setSelectedMatters(selectedMatters.filter(m => m.id !== matter.id));
    } else if (selectedMatters.length < 5) {
      setSelectedMatters([...selectedMatters, matter]);
    }
  };

  const handleAddCustom = () => {
    if (customInput.trim() && selectedMatters.length < 5) {
      const newMatter = addCustomLightMatter(customInput.trim());
      setAllMatters(getAllLightMatters());
      setSelectedMatters([...selectedMatters, newMatter]);
      setCustomInput('');
      setShowCustomInput(false);
      toast.success('Custom matter added!');
    }
  };

  const handleContinue = () => {
    if (selectedMatters.length >= 3) {
      onComplete(selectedMatters);
    }
  };

  const isValid = selectedMatters.length >= 3 && selectedMatters.length <= 5;

  return (
    <div className="min-h-screen flex flex-col px-6 pt-8 pb-32 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      
      <div className="max-w-2xl w-full mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Logo size="sm" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Select Your Light Matters
          </h1>
          <p className="text-white/60 mb-4">
            Choose 3-5 passions and joys that light you up
          </p>
          <div className="inline-block backdrop-blur-xl bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2">
            <span className="text-purple-200 font-semibold">
              {selectedMatters.length} / 5 selected
            </span>
          </div>
        </div>

        {/* Selected Matters */}
        {selectedMatters.length > 0 && (
          <div className="mb-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex flex-wrap gap-2">
              {selectedMatters.map((matter) => (
                <button
                  key={matter.id}
                  onClick={() => toggleMatter(matter)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-purple-500/30 border border-purple-500/50 text-white hover:bg-purple-500/40 transition-colors"
                >
                  <span className="text-sm">{matter.label}</span>
                  <X className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="space-y-4 mb-6">
          {Object.entries(categorizedMatters).map(([category, matters]) => (
            <div key={category} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white/80 font-semibold mb-3 text-sm uppercase tracking-wide">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {matters.map((matter) => {
                  const isSelected = selectedMatters.find(m => m.id === matter.id);
                  const isDisabled = !isSelected && selectedMatters.length >= 5;
                  const isCustom = matter.category === 'Custom';
                  
                  return (
                    <button
                      key={matter.id}
                      onClick={() => toggleMatter(matter)}
                      disabled={isDisabled}
                      className={`px-4 py-2 rounded-full text-sm transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-purple-500 text-white border-2 border-purple-400 font-semibold'
                          : isDisabled
                          ? 'bg-white/5 text-white/30 border border-white/10 cursor-not-allowed'
                          : 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-purple-500/50'
                      }`}
                    >
                      {isCustom && <Sparkles className="w-3.5 h-3.5" />}
                      <span>{matter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Add Custom Matter */}
        <div className="mb-8">
          {!showCustomInput ? (
            <button
              onClick={() => setShowCustomInput(true)}
              disabled={selectedMatters.length >= 5}
              className="w-full backdrop-blur-xl bg-white/5 border border-dashed border-white/20 rounded-2xl p-4 text-white/60 hover:text-white hover:border-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add custom matter to database</span>
            </button>
          ) : (
            <div className="backdrop-blur-xl bg-white/5 border border-purple-500/30 rounded-2xl p-4">
              <div className="flex gap-2">
                <Input
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
                  placeholder="Enter custom light matter..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  autoFocus
                />
                <Button
                  onClick={handleAddCustom}
                  className="bg-purple-500 hover:bg-purple-600 text-white"
                >
                  Add
                </Button>
                <Button
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomInput('');
                  }}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Cancel
                </Button>
              </div>
              <p className="text-white/50 text-xs mt-2">
                This will be added to the database for future users
              </p>
            </div>
          )}
        </div>

        {/* Continue Button */}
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
            onClick={handleContinue}
            disabled={!isValid}
            className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-6 text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
          >
            Continue
          </Button>
        </div>

        {!isValid && selectedMatters.length < 3 && (
          <p className="text-center text-purple-300/60 text-sm mt-3">
            Select at least 3 light matters to continue
          </p>
        )}

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
        </div>
      </div>
    </div>
  );
}