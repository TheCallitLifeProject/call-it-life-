import { useState, useEffect } from 'react';
import { Onboarding, type OnboardingData } from './components/Onboarding';
import { MainApp } from './components/MainApp';
import { Toaster } from './components/ui/sonner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SupabaseSetup } from './components/SupabaseSetup';
import * as storage from './utils/storage';
import * as auth from './utils/auth';
import { toast } from 'sonner@2.0.3';

export type Matter = {
  id: string;
  label: string;
  category?: string;
};

export type UserData = {
  id: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  darkMatters: Matter[];
  lightMatters: Matter[];
  bio?: string;
  profilePhoto?: string;
  email?: string;
  authMethod?: 'email' | 'google' | 'apple' | 'facebook';
};

export default function App() {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showSupabaseSetup, setShowSupabaseSetup] = useState(false);

  // Load userData from storage on mount
  useEffect(() => {
    async function loadUserData() {
      try {
        setIsLoading(true);
        
        console.log('[DEBUG] [App] Checking for existing session...');
        
        // Check if user has an active Supabase Auth session
        const session = await auth.getCurrentSession();
        
        if (session) {
          console.log('[SUCCESS] [App] Found active session for user:', session.userId);
          
          // Load user data from storage (tied to this auth session)
          const savedUserData = await storage.getItem<UserData>(`userData_${session.userId}`);
          const savedOnboardingComplete = await storage.getItem<boolean>(`onboardingComplete_${session.userId}`);
          
          if (savedUserData && savedOnboardingComplete) {
            console.log('[SUCCESS] [App] Loaded user data from storage');
            setUserData(savedUserData);
            setIsOnboardingComplete(true);
          } else {
            console.log('[INFO] [App] Session exists but onboarding not complete');
          }
        } else {
          console.log('[INFO] [App] No active session - checking legacy localStorage...');
          
          // Fallback: Check for legacy localStorage data (pre-auth implementation)
          const legacyData = localStorage.getItem('userData');
          const legacyComplete = localStorage.getItem('onboardingComplete');
          
          if (legacyData && legacyComplete === 'true') {
            console.log('[SUCCESS] [App] Found legacy data - will prompt user to create account');
            const parsedData = JSON.parse(legacyData);
            setUserData(parsedData);
            setIsOnboardingComplete(true);
          }
        }
      } catch (error) {
        console.error('[ERROR] [App] Failed to load user data:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadUserData();
    
    // Listen for auth state changes (login/logout events)
    const { data: { subscription } } = auth.onAuthStateChange(async (session) => {
      if (session) {
        console.log('[INFO] [App] Auth state changed - user logged in:', session.userId);
        // Reload user data for this session
        loadUserData();
      } else {
        console.log('[INFO] [App] Auth state changed - user logged out');
        setUserData(null);
        setIsOnboardingComplete(false);
      }
    });
    
    // Cleanup subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Handle onboarding completion
  const handleOnboardingComplete = async (data: OnboardingData) => {
    try {
      console.log('[COMPLETE] [App] Onboarding complete! Saving user data...');
      
      // Get the current authenticated user
      const session = await auth.getCurrentSession();
      
      if (!session) {
        console.error('[ERROR] [App] No active session - user must be logged in first');
        toast.error('Authentication error - please try logging in again');
        return;
      }
      
      const completeUserData: UserData = {
        id: session.userId, // Use actual Supabase user ID
        name: data.whyAreYouHereData?.name || data.signupData?.name || 'User',
        age: data.whyAreYouHereData?.age || data.signupData?.age || 25,
        gender: data.whyAreYouHereData?.sex || data.signupData?.gender || 'Prefer not to say',
        location: data.whyAreYouHereData?.location || data.signupData?.location || 'Unknown',
        darkMatters: data.darkMatters,
        lightMatters: data.lightMatters,
        bio: data.signupData?.bio,
        profilePhoto: data.whyAreYouHereData?.profilePhoto,
        email: session.email,
        authMethod: session.provider,
      };
      
      console.log('[SAVE] [App] Saving user data for user ID:', session.userId);
      
      // Save with user ID prefix so each user has their own data
      await storage.setItem(`userData_${session.userId}`, completeUserData);
      await storage.setItem(`onboardingComplete_${session.userId}`, true);
      
      console.log('[SUCCESS] [App] User data saved successfully!');
      
      setUserData(completeUserData);
      setIsOnboardingComplete(true);
    } catch (error) {
      console.error('[ERROR] [App] Failed to save user data:', error);
      toast.error('Failed to save your profile - please try again');
    }
  };

  // Handle logout
  const handleLogout = async () => {
    console.log('[LOGOUT] [App] Logging out...');
    
    // Sign out from Supabase Auth
    const result = await auth.signOut();
    
    if (!result.success) {
      console.error('[ERROR] [App] Logout failed:', result.error);
      toast.error('Logout failed - please try again');
      return;
    }
    
    console.log('[SUCCESS] [App] Logged out successfully');
    
    // Clear state
    setUserData(null);
    setIsOnboardingComplete(false);
    
    // Note: We don't clear user-specific data from storage here
    // It will remain in Supabase for when they log back in
    // localStorage.clear() is called by SettingsView if needed
    
    toast.success('Logged out successfully');
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A1628] flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  // Show Supabase setup screen if requested
  if (showSupabaseSetup) {
    return (
      <ErrorBoundary>
        <SupabaseSetup onBack={() => setShowSupabaseSetup(false)} />
        <Toaster position="top-center" />
      </ErrorBoundary>
    );
  }

  // If onboarding is complete, show main app
  if (isOnboardingComplete && userData) {
    return (
      <ErrorBoundary>
        <MainApp 
          userData={userData} 
          onLogout={handleLogout}
          onShowSupabaseSetup={() => setShowSupabaseSetup(true)}
        />
        <Toaster position="top-center" />
      </ErrorBoundary>
    );
  }

  // Otherwise show onboarding
  return (
    <ErrorBoundary>
      <Onboarding onComplete={handleOnboardingComplete} />
      <Toaster position="top-center" />
    </ErrorBoundary>
  );
}