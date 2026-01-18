import { useState } from 'react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Lock, 
  Shield, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Mail,
  Globe,
  Moon,
  Eye,
  Download,
  Database,
  Upload,
  CheckCircle,
  Wrench,
  Activity
} from 'lucide-react';
import * as storage from '../utils/storage';

type SettingsViewProps = {
  onBack: () => void;
  onLogout: () => void;
  subscriptionTier: 'free' | 'standard' | 'premium';
  onShowSupabaseSetup?: () => void;
};

export function SettingsView({ onBack, onLogout, subscriptionTier, onShowSupabaseSetup }: SettingsViewProps) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [storageMode, setStorageMode] = useState<'localStorage' | 'supabase' | 'hybrid'>(
    storage.getStorageMode()
  );
  const [isMigrating, setIsMigrating] = useState(false);
  const [showTableMissingWarning, setShowTableMissingWarning] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState(false);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = async () => {
    // Clear all localStorage data
    localStorage.clear();
    setShowLogoutConfirm(false);
    onLogout();
  };

  const handleTestSupabase = async () => {
    if (isTestingConnection) return; // Prevent multiple clicks
    
    setIsTestingConnection(true);
    
    try {
      // Don't use toast.loading - just show it immediately
      toast('🔄 Testing Supabase connection...', { duration: 1000 });
      
      // Test write
      await storage.setItem('_test_connection', { timestamp: Date.now() });
      
      // Test read
      const result = await storage.getItem('_test_connection');
      
      // Clear all toasts immediately
      toast.dismiss();
      
      if (result) {
        toast.success('✅ Supabase connected successfully!');
        // Clean up test data
        await storage.removeItem('_test_connection');
      } else {
        toast.error('❌ Supabase connection failed - falling back to localStorage');
      }
    } catch (error: any) {
      console.error('Supabase test failed:', error);
      
      // Clear all toasts immediately
      toast.dismiss();
      
      // Check if it's the table missing error
      if (error?.code === 'PGRST205' || error?.message?.includes('kv_store_1b0cff78')) {
        toast.error('❌ Database table not found! Click "Setup Database Table" above', {
          duration: 6000,
        });
        setShowTableMissingWarning(true);
      } else {
        toast.error('❌ Supabase connection error - using localStorage');
      }
    } finally {
      setIsTestingConnection(false);
    }
  };

  const handleMigrateData = async () => {
    const loadingToast = toast.loading('Migrating data to Supabase...');
    
    try {
      setIsMigrating(true);
      
      const result = await storage.migrateAllToSupabase();
      
      toast.dismiss(loadingToast);
      
      if (result.success > 0) {
        toast.success(`✅ Migrated ${result.success} items to Supabase!`);
        console.log('Migrated keys:', result.keys);
      } else {
        toast.warning('⚠️ No data found to migrate');
      }
      
      if (result.failed > 0) {
        toast.error(`❌ Failed to migrate ${result.failed} items`);
      }
    } catch (error) {
      console.error('Migration failed:', error);
      toast.dismiss(loadingToast);
      toast.error('❌ Migration failed - data remains in localStorage');
    } finally {
      setIsMigrating(false);
    }
  };

  const handleSwitchStorageMode = (mode: 'localStorage' | 'supabase' | 'hybrid') => {
    storage.setStorageMode(mode);
    setStorageMode(mode);
    
    const modeLabels = {
      localStorage: 'Local Storage Only',
      supabase: 'Supabase Only',
      hybrid: 'Hybrid Mode (Supabase + Local Backup)'
    };
    
    toast.success(`Storage mode: ${modeLabels[mode]}`);
  };

  const handleDataHealthCheck = async () => {
    try {
      toast('🔍 Checking data health...', { duration: 1000 });
      
      const health = await storage.getDataHealthCheck();
      
      console.log('=== DATA HEALTH CHECK ===');
      console.log(`Mode: ${health.mode}`);
      console.log(`\n📦 localStorage: ${health.localStorage.count} items`);
      console.log('Keys:', health.localStorage.keys);
      console.log(`\n☁️ Supabase: ${health.supabase.count} items`);
      console.log('Keys:', health.supabase.keys);
      console.log(`\n✅ In Both: ${health.inBoth.length} items`);
      console.log(health.inBoth);
      console.log(`\n📦 Only Local: ${health.onlyInLocal.length} items`);
      console.log(health.onlyInLocal);
      console.log(`\n☁️ Only Supabase: ${health.onlyInSupabase.length} items`);
      console.log(health.onlyInSupabase);
      console.log('=========================');
      
      toast.dismiss();
      
      const syncStatus = health.inBoth.length === health.localStorage.count && 
                         health.inBoth.length === health.supabase.count;
      
      if (syncStatus) {
        toast.success(`✅ Perfect sync! ${health.inBoth.length} items in both locations`);
      } else {
        toast.warning(
          `⚠️ Partial sync: ${health.localStorage.count} local, ${health.supabase.count} cloud. Check console!`,
          { duration: 5000 }
        );
      }
    } catch (error) {
      console.error('Health check failed:', error);
      toast.error('❌ Health check failed');
    }
  };

  type SettingsSection = {
    title: string;
    items: {
      icon: React.ElementType;
      label: string;
      value?: string;
      action: () => void;
      destructive?: boolean;
    }[];
  };

  const sections: SettingsSection[] = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Edit Profile',
          value: 'Update your personal information',
          action: () => toast.info('Profile editing coming soon!'),
        },
        {
          icon: Mail,
          label: 'Email',
          value: 'Update email address',
          action: () => toast.info('Email settings coming soon!'),
        },
        {
          icon: Lock,
          label: 'Password',
          value: 'Change your password',
          action: () => toast.info('Password change coming soon!'),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          value: 'Manage notification preferences',
          action: () => toast.info('Notification settings coming soon!'),
        },
        {
          icon: Mail,
          label: 'Email Notifications',
          value: 'Control email alerts',
          action: () => toast.info('Email notification settings coming soon!'),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: Eye,
          label: 'Privacy Settings',
          value: 'Control who can see your profile',
          action: () => toast.info('Privacy settings coming soon!'),
        },
        {
          icon: Shield,
          label: 'Blocked Users',
          value: 'Manage blocked accounts',
          action: () => toast.info('Blocked users list coming soon!'),
        },
        {
          icon: Lock,
          label: 'Two-Factor Authentication',
          value: 'Add extra security',
          action: () => toast.info('2FA setup coming soon!'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Moon,
          label: 'Dark Mode',
          value: 'Always on',
          action: () => toast.info('Theme settings coming soon!'),
        },
        {
          icon: Globe,
          label: 'Language',
          value: 'English',
          action: () => toast.info('Language settings coming soon!'),
        },
      ],
    },
    {
      title: 'Developer',
      items: [
        {
          icon: Wrench,
          label: '🛠️ Setup Database Table',
          value: 'Click to copy SQL setup code',
          action: () => {
            if (onShowSupabaseSetup) {
              onShowSupabaseSetup();
            } else {
              toast.error('Setup handler not configured');
            }
          },
        },
        {
          icon: Database,
          label: 'Storage Mode',
          value: storageMode === 'localStorage' 
            ? 'Local Storage (Default)' 
            : storageMode === 'supabase'
            ? 'Supabase Database'
            : 'Hybrid (Supabase + Local)',
          action: () => {
            const modes: Array<'localStorage' | 'supabase' | 'hybrid'> = ['localStorage', 'hybrid', 'supabase'];
            const currentIndex = modes.indexOf(storageMode);
            const nextMode = modes[(currentIndex + 1) % modes.length];
            handleSwitchStorageMode(nextMode);
          },
        },
        {
          icon: CheckCircle,
          label: 'Test Supabase Connection',
          value: 'Verify database connectivity',
          action: handleTestSupabase,
        },
        {
          icon: Upload,
          label: 'Migrate to Supabase',
          value: isMigrating ? 'Migrating...' : 'Move data to cloud database',
          action: handleMigrateData,
        },
        {
          icon: Activity,
          label: 'Data Health Check',
          value: 'Check data integrity and sync status',
          action: handleDataHealthCheck,
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          label: 'Help Center',
          value: 'Get support',
          action: () => toast.info('Help center coming soon!'),
        },
        {
          icon: Download,
          label: 'Download My Data',
          value: 'Export your information',
          action: () => toast.success('Data export started! Check your email.'),
        },
      ],
    },
    {
      title: 'Account Actions',
      items: [
        {
          icon: LogOut,
          label: 'Logout',
          value: 'Sign out of your account',
          action: handleLogout,
          destructive: true,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-black/80 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Settings</h1>
            <p className="text-white/60 text-sm">
              Manage your account and preferences
            </p>
          </div>
        </div>
      </div>

      {/* Subscription Status Banner */}
      <div className="p-5">
        {/* Table Missing Warning Banner */}
        {showTableMissingWarning && (
          <div className="backdrop-blur-xl bg-red-500/20 border border-red-500/40 rounded-3xl p-6 mb-4 animate-pulse">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/30 border border-red-500/50 flex items-center justify-center flex-shrink-0">
                <Database className="w-6 h-6 text-red-300" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg mb-2">
                  ⚠️ Database Table Missing!
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  The Supabase database table hasn't been created yet. Click the button below to get the SQL setup code.
                </p>
                <Button
                  onClick={() => {
                    setShowTableMissingWarning(false);
                    if (onShowSupabaseSetup) {
                      onShowSupabaseSetup();
                    }
                  }}
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-6 py-3 font-semibold"
                >
                  🛠️ Setup Database Now
                </Button>
              </div>
              <button
                onClick={() => setShowTableMissingWarning(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <div className={`backdrop-blur-xl border rounded-3xl p-6 ${
          subscriptionTier === 'free' 
            ? 'bg-white/5 border-white/10'
            : 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold text-lg mb-1">
                {subscriptionTier === 'free' && 'Free Account'}
                {subscriptionTier === 'standard' && '✨ Standard Subscriber'}
                {subscriptionTier === 'premium' && '⚡ Premium Subscriber'}
              </h3>
              <p className="text-white/60 text-sm">
                {subscriptionTier === 'free' && 'Upgrade to unlock all features'}
                {subscriptionTier === 'standard' && 'You have access to premium features'}
                {subscriptionTier === 'premium' && 'Full access to all features'}
              </p>
            </div>
            {subscriptionTier !== 'premium' && (
              <Button
                onClick={() => console.log('Upgrade')}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-6 py-2 font-semibold whitespace-nowrap"
              >
                Upgrade
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-5 space-y-6">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h2 className="text-white/40 text-xs font-bold uppercase tracking-wider mb-3 px-2">
              {section.title}
            </h2>
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIndex}
                    onClick={item.action}
                    className={`w-full p-5 flex items-center gap-4 transition-colors ${
                      itemIndex !== section.items.length - 1 ? 'border-b border-white/10' : ''
                    } ${
                      item.destructive 
                        ? 'hover:bg-red-500/10' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      item.destructive 
                        ? 'bg-red-500/20 border border-red-500/30' 
                        : 'bg-white/10 border border-white/20'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        item.destructive ? 'text-red-400' : 'text-white/60'
                      }`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-semibold ${
                        item.destructive ? 'text-red-400' : 'text-white'
                      }`}>
                        {item.label}
                      </p>
                      {item.value && (
                        <p className="text-white/50 text-sm">
                          {item.value}
                        </p>
                      )}
                    </div>
                    <ChevronRight className={`w-5 h-5 ${
                      item.destructive ? 'text-red-400/60' : 'text-white/40'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* App Version */}
        <div className="text-center pb-8">
          <p className="text-white/30 text-sm">
            Call It Life v1.0.0
          </p>
          <p className="text-white/20 text-xs mt-1">
            © 2026 Call It Life. All rights reserved.
          </p>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          />
          
          <div className="relative backdrop-blur-xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-3xl p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center mb-4">
                <LogOut className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Logout?
              </h3>
              <p className="text-white/60">
                Are you sure you want to logout? You'll need to sign in again to access your account.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-2xl py-3 border border-white/20"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmLogout}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl py-3"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}