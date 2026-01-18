import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { Button } from '../ui/button';
import { DarkMattersSelectScreen } from './DarkMattersSelectScreen';
import { LightMattersSelectScreen } from './LightMattersSelectScreen';
import type { Matter } from '../../data/types';

type LifeMapEditorProps = {
  currentLightMatters: Matter[];
  currentDarkMatters: Matter[];
  onSave: (lightMatters: Matter[], darkMatters: Matter[]) => void;
  onCancel: () => void;
};

export function LifeMapEditor({ 
  currentLightMatters, 
  currentDarkMatters, 
  onSave, 
  onCancel 
}: LifeMapEditorProps) {
  const [editingSection, setEditingSection] = useState<'dark' | 'light' | null>(null);
  const [selectedDarkMatters, setSelectedDarkMatters] = useState<Matter[]>(currentDarkMatters);
  const [selectedLightMatters, setSelectedLightMatters] = useState<Matter[]>(currentLightMatters);

  const handleDarkMattersContinue = (matters: Matter[]) => {
    setSelectedDarkMatters(matters);
    setEditingSection(null);
  };

  const handleLightMattersContinue = (matters: Matter[]) => {
    setSelectedLightMatters(matters);
    setEditingSection(null);
  };

  const handleSave = () => {
    if (selectedDarkMatters.length >= 3 && selectedLightMatters.length >= 3) {
      onSave(selectedLightMatters, selectedDarkMatters);
    }
  };

  const isValid = selectedDarkMatters.length >= 3 && selectedLightMatters.length >= 3;

  // Dark Matters onboarding screen
  if (editingSection === 'dark') {
    return (
      <DarkMattersSelectScreen
        initialSelectedMatters={selectedDarkMatters}
        onComplete={handleDarkMattersContinue}
        onBack={() => setEditingSection(null)}
      />
    );
  }

  // Light Matters onboarding screen
  if (editingSection === 'light') {
    return (
      <LightMattersSelectScreen
        initialSelectedMatters={selectedLightMatters}
        onComplete={handleLightMattersContinue}
        onBack={() => setEditingSection(null)}
      />
    );
  }

  // Overview screen
  return (
    <div className="min-h-screen bg-[#0A0F1E] p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Edit Life Map</h1>
            <p className="text-white/60 text-sm">
              Update your Dark and Light Matters to refine your constellation matches
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dark Matters Section */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Dark Matters</h3>
              <p className="text-white/60 text-sm">
                {selectedDarkMatters.length} selected (3-5 required)
              </p>
            </div>
            <Button
              onClick={() => setEditingSection('dark')}
              variant="outline"
              className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
            >
              Edit
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedDarkMatters.map(matter => (
              <div
                key={matter.id}
                className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-200 text-sm"
              >
                {matter.icon} {matter.label}
              </div>
            ))}
          </div>
        </div>

        {/* Light Matters Section */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Light Matters</h3>
              <p className="text-white/60 text-sm">
                {selectedLightMatters.length} selected (3-5 required)
              </p>
            </div>
            <Button
              onClick={() => setEditingSection('light')}
              variant="outline"
              className="border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10"
            >
              Edit
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedLightMatters.map(matter => (
              <div
                key={matter.id}
                className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-sm"
              >
                {matter.icon} {matter.label}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={onCancel}
            variant="outline"
            className="flex-1 border-white/20 text-white hover:bg-white/10"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isValid}
            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white disabled:opacity-50"
          >
            Save Changes
          </Button>
        </div>

        {!isValid && (
          <p className="text-center text-red-400/80 text-sm mt-4">
            Please select 3-5 matters for both Dark and Light sections
          </p>
        )}
      </div>
    </div>
  );
}