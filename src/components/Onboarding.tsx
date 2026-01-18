import { useState, useMemo } from 'react';
import { AuthScreen, type AuthData } from './onboarding/AuthScreen';
import { WelcomeScreen } from './onboarding/WelcomeScreen';
import { DarkMattersSelectScreen } from './onboarding/DarkMattersSelectScreen';
import { LightMattersSelectScreen } from './onboarding/LightMattersSelectScreen';
import { LifeMapPreview } from './onboarding/LifeMapPreview';
import { MatchingExplainer } from './onboarding/MatchingExplainer';
import { WhyAreYouHerePage, type WhyAreYouHereData } from './WhyAreYouHerePage';
import { InviteContacts } from './onboarding/InviteContacts';
import type { Matter } from '../data/matters';

export interface OnboardingData {
  authData: AuthData;
  darkMatters: Matter[];
  lightMatters: Matter[];
  whyAreYouHereData?: WhyAreYouHereData;
}

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [authData, setAuthData] = useState<AuthData | null>(null);
  const [darkMatters, setDarkMatters] = useState<Matter[]>([]);
  const [lightMatters, setLightMatters] = useState<Matter[]>([]);
  const [whyAreYouHereData, setWhyAreYouHereData] = useState<WhyAreYouHereData | null>(null);

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleAuthComplete = (data: AuthData) => {
    setAuthData(data);
    handleNext();
  };

  const handleDarkMattersComplete = (selected: Matter[]) => {
    setDarkMatters(selected);
    handleNext();
  };

  const handleLightMattersComplete = (selected: Matter[]) => {
    setLightMatters(selected);
    handleNext();
  };

  const handleWhyAreYouHereComplete = (data: WhyAreYouHereData) => {
    setWhyAreYouHereData(data);
    handleNext();
  };

  const handleFinish = () => {
    if (!authData) return; // Should never happen, but TypeScript safety
    onComplete({ 
      authData, 
      darkMatters, 
      lightMatters, 
      whyAreYouHereData: whyAreYouHereData || undefined
    });
  };

  const steps = [
    <AuthScreen key="auth" onComplete={handleAuthComplete} />,
    <WelcomeScreen key="welcome" onContinue={handleNext} />,
    <DarkMattersSelectScreen key="dark" onComplete={handleDarkMattersComplete} onBack={handleBack} />,
    <LightMattersSelectScreen key="light" onComplete={handleLightMattersComplete} onBack={handleBack} />,
    <LifeMapPreview 
      key="preview" 
      darkMatters={darkMatters} 
      lightMatters={lightMatters} 
      onNext={handleNext}
      onBack={handleBack}
    />,
    <MatchingExplainer 
      key="explainer" 
      onFinish={handleNext}
      onBack={handleBack}
    />,
    <WhyAreYouHerePage
      key="why"
      onNext={handleWhyAreYouHereComplete}
      onBack={handleBack}
    />,
    <InviteContacts
      key="invite"
      onNext={handleFinish}
      onBack={handleBack}
    />,
  ];

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden">
      {/* Background gradient effects - matching Figma design */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C391F3] opacity-20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#277FA7] opacity-15 blur-[100px] rounded-full" />
      
      {/* Content */}
      <div className="relative z-10">
        {steps[step]}
      </div>

      {/* Progress indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === step 
                ? 'w-8 bg-gradient-to-r from-[#C391F3] to-[#277FA7]' 
                : index < step 
                ? 'w-1.5 bg-white/40' 
                : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}