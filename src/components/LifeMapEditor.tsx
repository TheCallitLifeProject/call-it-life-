import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  X, 
  Plus, 
  Check, 
  Search, 
  Sparkles,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import { getAllDarkMatters, getAllLightMatters, addCustomMatter } from '../data/matters';
import type { Matter } from '../App';
import { MOCK_USERS } from '../data/mockUsers';
import { toast } from 'sonner@2.0.3';

type LifeMapEditorProps = {
  currentLightMatters: Matter[];
  currentDarkMatters: Matter[];
  onSave: (lightMatters: Matter[], darkMatters: Matter[]) => void;
  onCancel: () => void;
};

type MatterType = 'light' | 'dark';

export function LifeMapEditor({
  currentLightMatters,
  currentDarkMatters,
  onSave,
  onCancel,
}: LifeMapEditorProps) {
  const [lightMatters, setLightMatters] = useState<Matter[]>(currentLightMatters);
  const [darkMatters, setDarkMatters] = useState<Matter[]>(currentDarkMatters);
  const [activeTab, setActiveTab] = useState<MatterType>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customMatterInput, setCustomMatterInput] = useState('');

  // Get all available matters
  const allLightMatters = getAllLightMatters();
  const allDarkMatters = getAllDarkMatters();

  // Calculate match impact
  const [matchImpact, setMatchImpact] = useState({
    current: 0,
    projected: 0,
    change: 0,
  });

  useEffect(() => {
    // Calculate current and projected matches
    const currentMatches = calculateMatches(currentLightMatters, currentDarkMatters);
    const projectedMatches = calculateMatches(lightMatters, darkMatters);
    
    setMatchImpact({
      current: currentMatches,
      projected: projectedMatches,
      change: projectedMatches - currentMatches,
    });
  }, [lightMatters, darkMatters, currentLightMatters, currentDarkMatters]);

  const calculateMatches = (light: Matter[], dark: Matter[]): number => {
    // Simple calculation: count users who share at least 1 matter
    return MOCK_USERS.filter(user => {
      const hasLightMatch = light.some(matter => 
        user.lightMatters?.some(um => um.id === matter.id)
      );
      const hasDarkMatch = dark.some(matter => 
        user.darkMatters?.some(um => um.id === matter.id)
      );
      return hasLightMatch || hasDarkMatch;
    }).length;
  };

  const toggleMatter = (matter: Matter, type: MatterType) => {
    if (type === 'light') {
      const isSelected = lightMatters.some(m => m.id === matter.id);
      if (isSelected) {
        if (lightMatters.length <= 3) {
          toast.error('You must have at least 3 Light Matters');
          return;
        }
        setLightMatters(lightMatters.filter(m => m.id !== matter.id));
      } else {
        if (lightMatters.length >= 5) {
          toast.error('You can only select up to 5 Light Matters');
          return;
        }
        setLightMatters([...lightMatters, matter]);
      }
    } else {
      const isSelected = darkMatters.some(m => m.id === matter.id);
      if (isSelected) {
        if (darkMatters.length <= 3) {
          toast.error('You must have at least 3 Dark Matters');
          return;
        }
        setDarkMatters(darkMatters.filter(m => m.id !== matter.id));
      } else {
        if (darkMatters.length >= 5) {
          toast.error('You can only select up to 5 Dark Matters');
          return;
        }
        setDarkMatters([...darkMatters, matter]);
      }
    }
  };

  const handleAddCustomMatter = () => {
    if (!customMatterInput.trim()) {
      toast.error('Please enter a matter name');
      return;
    }

    const newMatter = addCustomMatter(customMatterInput.trim(), activeTab);
    
    if (activeTab === 'light') {
      if (lightMatters.length >= 5) {
        toast.error('You can only select up to 5 Light Matters');
        return;
      }
      setLightMatters([...lightMatters, newMatter]);
    } else {
      if (darkMatters.length >= 5) {
        toast.error('You can only select up to 5 Dark Matters');
        return;
      }
      setDarkMatters([...darkMatters, newMatter]);
    }

    setCustomMatterInput('');
    setShowCustomInput(false);
    toast.success('Custom matter added!');
  };

  const handleSave = () => {
    if (lightMatters.length < 3 || lightMatters.length > 5) {
      toast.error('Please select 3-5 Light Matters');
      return;
    }
    if (darkMatters.length < 3 || darkMatters.length > 5) {
      toast.error('Please select 3-5 Dark Matters');
      return;
    }
    onSave(lightMatters, darkMatters);
  };

  // Filter matters based on search
  const filterMatters = (matters: Matter[]) => {
    if (!searchQuery.trim()) return matters;
    return matters.filter(m => 
      m.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.category && m.category.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  const groupByCategory = (matters: Matter[]) => {
    const grouped: Record<string, Matter[]> = {};
    matters.forEach(matter => {
      const category = matter.category || 'Other';
      if (!grouped[category]) grouped[category] = [];
      grouped[category].push(matter);
    });
    return grouped;
  };

  const currentMatters = activeTab === 'light' ? lightMatters : darkMatters;
  const availableMatters = activeTab === 'light' ? allLightMatters : allDarkMatters;
  const filteredMatters = filterMatters(availableMatters);
  const groupedMatters = groupByCategory(filteredMatters);

  const hasChanges = 
    JSON.stringify(lightMatters) !== JSON.stringify(currentLightMatters) ||
    JSON.stringify(darkMatters) !== JSON.stringify(currentDarkMatters);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Edit Your Life Map</h2>
        <p className="text-white/60 text-sm">
          Update your matters to refine your constellation matches
        </p>
      </div>

      {/* Match Impact Preview */}
      {hasChanges && (
        <div className="backdrop-blur-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                {matchImpact.change > 0 ? (
                  <TrendingUp className="w-6 h-6 text-green-400" />
                ) : matchImpact.change < 0 ? (
                  <TrendingDown className="w-6 h-6 text-red-400" />
                ) : (
                  <Minus className="w-6 h-6 text-white/60" />
                )}
              </div>
              <div>
                <p className="text-white font-semibold">Match Impact Preview</p>
                <p className="text-white/60 text-sm">
                  {matchImpact.current} matches → {matchImpact.projected} matches
                  {matchImpact.change !== 0 && (
                    <span className={matchImpact.change > 0 ? 'text-green-400' : 'text-red-400'}>
                      {' '}({matchImpact.change > 0 ? '+' : ''}{matchImpact.change})
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Current Selection Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="backdrop-blur-xl bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">☀️</span>
            <h3 className="text-white font-semibold">Light Matters</h3>
            <Badge variant="secondary" className="ml-auto bg-purple-500/30 text-purple-200 border-purple-400/50">
              {lightMatters.length}/5
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {lightMatters.map(matter => (
              <span
                key={matter.id}
                className="px-3 py-1.5 rounded-full bg-purple-500/30 border border-purple-400/50 text-white text-sm flex items-center gap-1.5"
              >
                {matter.label}
                <button
                  onClick={() => toggleMatter(matter, 'light')}
                  className="hover:bg-purple-500/50 rounded-full p-0.5 transition-colors"
                  disabled={lightMatters.length <= 3}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🌑</span>
            <h3 className="text-white font-semibold">Dark Matters</h3>
            <Badge variant="secondary" className="ml-auto bg-cyan-500/30 text-cyan-200 border-cyan-400/50">
              {darkMatters.length}/5
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {darkMatters.map(matter => (
              <span
                key={matter.id}
                className="px-3 py-1.5 rounded-full bg-cyan-500/30 border border-cyan-400/50 text-white text-sm flex items-center gap-1.5"
              >
                {matter.label}
                <button
                  onClick={() => toggleMatter(matter, 'dark')}
                  className="hover:bg-cyan-500/50 rounded-full p-0.5 transition-colors"
                  disabled={darkMatters.length <= 3}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Matter Selection */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('light')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'light'
                ? 'bg-white/10 text-white border-b-2 border-purple-500'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            ☀️ Light Matters
          </button>
          <button
            onClick={() => setActiveTab('dark')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'dark'
                ? 'bg-white/10 text-white border-b-2 border-cyan-500'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            🌑 Dark Matters
          </button>
        </div>

        {/* Search and Add Custom */}
        <div className="p-6 border-b border-white/10 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Search matters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white rounded-2xl"
            />
          </div>

          {!showCustomInput ? (
            <Button
              onClick={() => setShowCustomInput(true)}
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10 rounded-2xl"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Custom Matter
            </Button>
          ) : (
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder={`Enter custom ${activeTab} matter...`}
                value={customMatterInput}
                onChange={(e) => setCustomMatterInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddCustomMatter()}
                className="flex-1 bg-white/10 border-white/20 text-white rounded-2xl"
                autoFocus
              />
              <Button
                onClick={handleAddCustomMatter}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-4"
              >
                <Check className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => {
                  setShowCustomInput(false);
                  setCustomMatterInput('');
                }}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-2xl px-4"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Matter List */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {filteredMatters.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-white/20 mx-auto mb-3" />
              <p className="text-white/60">No matters found</p>
              <p className="text-white/40 text-sm mt-1">Try a different search term</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedMatters).map(([category, matters]) => (
                <div key={category}>
                  <h4 className="text-white/60 text-sm font-semibold mb-3 uppercase tracking-wide">
                    {category}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {matters.map(matter => {
                      const isSelected = currentMatters.some(m => m.id === matter.id);
                      const isCustom = matter.category === 'Custom';

                      return (
                        <button
                          key={matter.id}
                          onClick={() => toggleMatter(matter, activeTab)}
                          className={`px-3 py-2.5 rounded-xl border-2 transition-all text-left text-sm ${
                            isSelected
                              ? activeTab === 'light'
                                ? 'bg-purple-500/30 border-purple-400/70 text-white font-semibold'
                                : 'bg-cyan-500/30 border-cyan-400/70 text-white font-semibold'
                              : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="flex-1 truncate">{matter.label}</span>
                            {isCustom && <Sparkles className="w-3 h-3 flex-shrink-0" />}
                            {isSelected && <Check className="w-4 h-4 flex-shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Validation Warning */}
      {(lightMatters.length < 3 || darkMatters.length < 3) && (
        <div className="backdrop-blur-xl bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-semibold text-sm">Selection required</p>
              <p className="text-white/70 text-sm">
                You must select at least 3 matters in each category to maintain quality matches.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          onClick={onCancel}
          variant="outline"
          className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={!hasChanges || lightMatters.length < 3 || darkMatters.length < 3}
          className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}