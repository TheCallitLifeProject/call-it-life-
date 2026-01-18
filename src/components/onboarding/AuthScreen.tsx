import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Eye, EyeOff, Mail, Lock, CheckCircle2, XCircle } from 'lucide-react';
import { Logo } from '../Logo';
import { toast } from 'sonner@2.0.3';
import * as auth from '../../utils/auth';

// Social login icons as SVG components
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.5 10.2273C19.5 9.51823 19.4409 8.83641 19.3318 8.18184H10V12.0491H15.3818C15.15 13.3 14.4455 14.3591 13.3864 15.0682V17.5773H16.5682C18.4091 15.8773 19.5 13.2727 19.5 10.2273Z" fill="#4285F4"/>
    <path d="M10 20C12.7 20 14.9636 19.1045 16.5682 17.5773L13.3864 15.0682C12.4909 15.6682 11.3455 16.0227 10 16.0227C7.39545 16.0227 5.19091 14.3045 4.40455 11.9545H1.12727V14.5409C2.72273 17.7182 6.10909 20 10 20Z" fill="#34A853"/>
    <path d="M4.40455 11.9545C4.20455 11.3545 4.09091 10.7136 4.09091 10.05C4.09091 9.38636 4.20455 8.74546 4.40455 8.14546V5.55908H1.12727C0.409091 6.98636 0 8.57273 0 10.05C0 11.5273 0.409091 13.1136 1.12727 14.5409L4.40455 11.9545Z" fill="#FBBC05"/>
    <path d="M10 3.97727C11.4682 3.97727 12.7864 4.48182 13.8227 5.47273L16.6364 2.65909C14.9591 1.08182 12.6955 0 10 0C6.10909 0 2.72273 2.28182 1.12727 5.45909L4.40455 8.04546C5.19091 5.69546 7.39545 3.97727 10 3.97727Z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.5658 10.4844C16.5532 8.31094 18.3691 7.26094 18.4502 7.20781C17.4277 5.77344 15.8471 5.58125 15.3096 5.56094C13.9846 5.42969 12.7002 6.37031 12.0252 6.37031C11.3377 6.37031 10.2877 5.57344 9.16895 5.59531C7.70645 5.61719 6.34395 6.45781 5.60645 7.77344C4.09395 10.4375 5.21895 14.3781 6.68145 16.5375C7.41895 17.5969 8.27832 18.7859 9.39707 18.7438C10.4908 18.6969 10.8971 18.0141 12.2096 18.0141C13.5096 18.0141 13.8783 18.7438 15.0221 18.7187C16.1971 18.6969 16.9502 17.6531 17.6627 16.5844C18.5096 15.3687 18.8533 14.1781 18.8658 14.1156C18.8377 14.1062 16.5815 13.2344 16.5658 10.4844ZM14.4221 4.17344C15.0283 3.43906 15.4471 2.42969 15.3315 1.40625C14.4627 1.44375 13.4002 2.01406 12.769 2.72344C12.2096 3.34531 11.7096 4.38281 11.8377 5.36719C12.8096 5.44219 13.8033 4.87031 14.4221 4.17344Z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 10C20 4.47715 15.5229 0 10 0C4.47715 0 0 4.47715 0 10C0 14.9912 3.65684 19.1283 8.4375 19.8785V12.8906H5.89844V10H8.4375V7.79688C8.4375 5.29063 9.93047 3.90625 12.2146 3.90625C13.3084 3.90625 14.4531 4.10156 14.4531 4.10156V6.5625H13.1922C11.95 6.5625 11.5625 7.3334 11.5625 8.125V10H14.3359L13.8926 12.8906H11.5625V19.8785C16.3432 19.1283 20 14.9912 20 10Z"/>
  </svg>
);

type AuthMode = 'initial' | 'login' | 'signup';

export interface AuthData {
  email: string;
  authMethod: 'email' | 'google' | 'apple' | 'facebook';
}

interface AuthScreenProps {
  onComplete: (data: AuthData) => void;
}

export function AuthScreen({ onComplete }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('initial');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Password validation
  const passwordRequirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
  };

  const isPasswordValid = Object.values(passwordRequirements).every(req => req);
  const passwordsMatch = password === confirmPassword;

  const handleSocialLogin = async (provider: 'google' | 'apple' | 'facebook') => {
    setIsLoading(true);
    setError('');
    
    console.log(`🔐 Initiating ${provider} OAuth login...`);
    
    // Show helpful message about OAuth setup
    toast(`Connecting to ${provider}...`, { duration: 2000 });
    
    const result = await auth.signInWithOAuth(provider);
    
    if (!result.success) {
      const errorMsg = result.error || `Failed to sign in with ${provider}`;
      
      // Check if it's a provider not enabled error
      if (errorMsg.includes('400') || errorMsg.includes('not enabled') || errorMsg.includes('provider')) {
        let setupInstructions = '';
        
        if (provider === 'apple') {
          setupInstructions = `Apple Sign-In requires setup in both Apple Developer Portal and Supabase. See APPLE_SIGNIN_SETUP.md for detailed instructions.`;
        } else if (provider === 'google') {
          setupInstructions = `Google login requires additional setup. Configure Google OAuth in your Supabase dashboard.`;
        } else {
          setupInstructions = `${provider} login requires additional setup. Configure ${provider} OAuth in your Supabase dashboard.`;
        }
        
        setError(`${provider} login requires additional setup. Please use Email for now, or follow the setup guide.`);
        toast.error(setupInstructions, { duration: 8000 });
        
        // Log the setup instructions to console for easy access
        if (provider === 'apple') {
          console.log('📱 [Auth] Apple Sign-In Setup Required:');
          console.log('1. Create App ID in Apple Developer Portal');
          console.log('2. Create Services ID for web auth');
          console.log('3. Generate private key (.p8 file)');
          console.log('4. Configure in Supabase Dashboard → Authentication → Providers → Apple');
          console.log('5. See /APPLE_SIGNIN_SETUP.md for complete guide');
        }
      } else {
        setError(errorMsg);
        toast.error(errorMsg);
      }
      
      setIsLoading(false);
      return;
    }
    
    // OAuth will redirect - onComplete will be called after redirect
    toast('Redirecting to ' + provider + '...', { duration: 2000 });
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    
    console.log('🔐 Attempting email login...');
    
    const result = await auth.signIn(email, password);
    
    if (!result.success) {
      setError(result.error || 'Login failed');
      setIsLoading(false);
      toast.error(result.error || 'Login failed');
      return;
    }
    
    console.log('✅ Email login successful!');
    toast.success('Welcome back!');
    
    // Pass session data to onboarding
    onComplete({
      email: result.session!.email,
      authMethod: 'email',
    });
  };

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (!isPasswordValid) {
      setError('Password does not meet requirements');
      return;
    }

    if (!passwordsMatch) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    
    console.log('🔐 Attempting email signup...');
    
    const result = await auth.signUp(email, password);
    
    if (!result.success) {
      setError(result.error || 'Signup failed');
      setIsLoading(false);
      toast.error(result.error || 'Signup failed', { duration: 8000 });
      return;
    }
    
    // Check if email confirmation is needed
    if (result.needsConfirmation) {
      console.log('⏳ Account created but needs email confirmation');
      setError(result.error || 'Please check your email to confirm your account');
      toast('Account created! Check your email to confirm.', { duration: 10000 });
      setIsLoading(false);
      // Switch to login mode so they can login after confirming
      setMode('login');
      return;
    }
    
    console.log('✅ Email signup successful with immediate session!');
    toast.success('Account created! Welcome to Call It Life!');
    
    // Pass session data to onboarding
    onComplete({
      email: result.session!.email,
      authMethod: 'email',
    });
  };

  // Initial screen - Choose auth method
  if (mode === 'initial') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#151b3d] to-[#0a0e27] text-white flex flex-col items-center justify-center p-6">
        {/* Logo */}
        <div className="mb-12">
          <Logo className="w-24 h-24" />
        </div>

        {/* Title */}
        <div className="text-center mb-12 max-w-md">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Welcome to Call It Life
          </h1>
          <p className="text-white/60 text-lg">
            Connect through authentic vulnerability, not perfection
          </p>
        </div>

        {/* Auth Options */}
        <div className="w-full max-w-md space-y-4">
          {/* Email/Password */}
          <div className="space-y-3">
            <Button
              onClick={() => setMode('signup')}
              className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 text-lg font-semibold"
            >
              <Mail className="w-5 h-5 mr-2" />
              Continue with Email
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#0a0e27] text-white/60">or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button
              disabled={true}
              className="w-full backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-4 flex items-center justify-center gap-3 transition-all opacity-50 cursor-not-allowed relative"
            >
              <GoogleIcon />
              <span className="font-semibold">Continue with Google</span>
              <span className="absolute right-4 text-xs text-white/60 bg-white/10 px-2 py-1 rounded-full">Coming Soon</span>
            </button>

            <button
              disabled={true}
              className="w-full backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-4 flex items-center justify-center gap-3 transition-all opacity-50 cursor-not-allowed relative"
            >
              <AppleIcon />
              <span className="font-semibold">Continue with Apple</span>
              <span className="absolute right-4 text-xs text-white/60 bg-white/10 px-2 py-1 rounded-full">Coming Soon</span>
            </button>

            <button
              disabled={true}
              className="w-full backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-4 flex items-center justify-center gap-3 transition-all opacity-50 cursor-not-allowed relative"
            >
              <FacebookIcon />
              <span className="font-semibold">Continue with Facebook</span>
              <span className="absolute right-4 text-xs text-white/60 bg-white/10 px-2 py-1 rounded-full">Coming Soon</span>
            </button>
          </div>

          {/* Login Link */}
          <div className="text-center pt-6">
            <p className="text-white/60">
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
              >
                Log in
              </button>
            </p>
          </div>
        </div>

        {/* Terms */}
        <p className="text-white/40 text-xs mt-12 max-w-md text-center">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    );
  }

  // Login screen
  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#151b3d] to-[#0a0e27] text-white flex flex-col items-center justify-center p-6">
        {/* Logo */}
        <div className="mb-8">
          <Logo className="w-20 h-20" />
        </div>

        {/* Form Container */}
        <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-2 text-center">Welcome Back</h2>
          <p className="text-white/60 text-center mb-8">Log in to your account</p>

          <form onSubmit={handleEmailLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-white/80 text-sm font-semibold mb-2 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-12 bg-white/10 border-white/20 text-white rounded-2xl py-6"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-white/80 text-sm font-semibold mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 bg-white/10 border-white/20 text-white rounded-2xl py-6"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 text-lg font-semibold"
            >
              {isLoading ? 'Logging in...' : 'Log In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-white/60">or</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
              className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
            >
              <GoogleIcon />
              <span className="font-medium">Google</span>
            </button>

            <button
              onClick={() => handleSocialLogin('apple')}
              disabled={isLoading}
              className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
            >
              <AppleIcon />
              <span className="font-medium">Apple</span>
            </button>

            <button
              onClick={() => handleSocialLogin('facebook')}
              disabled={isLoading}
              className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
            >
              <FacebookIcon />
              <span className="font-medium">Facebook</span>
            </button>
          </div>

          {/* Back to signup */}
          <div className="text-center mt-6">
            <button
              onClick={() => setMode('initial')}
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Signup screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#151b3d] to-[#0a0e27] text-white flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <div className="mb-8">
        <Logo className="w-20 h-20" />
      </div>

      {/* Form Container */}
      <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8">
        <h2 className="text-3xl font-bold mb-2 text-center">Create Account</h2>
        <p className="text-white/60 text-center mb-8">Start your journey with us</p>

        <form onSubmit={handleEmailSignup} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-white/80 text-sm font-semibold mb-2 block">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full pl-12 bg-white/10 border-white/20 text-white rounded-2xl py-6"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-white/80 text-sm font-semibold mb-2 block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full pl-12 pr-12 bg-white/10 border-white/20 text-white rounded-2xl py-6"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Password Requirements */}
            {password && (
              <div className="mt-3 space-y-2">
                <div className={`flex items-center gap-2 text-xs ${passwordRequirements.minLength ? 'text-green-400' : 'text-white/40'}`}>
                  {passwordRequirements.minLength ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>At least 8 characters</span>
                </div>
                <div className={`flex items-center gap-2 text-xs ${passwordRequirements.hasUpperCase ? 'text-green-400' : 'text-white/40'}`}>
                  {passwordRequirements.hasUpperCase ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>One uppercase letter</span>
                </div>
                <div className={`flex items-center gap-2 text-xs ${passwordRequirements.hasLowerCase ? 'text-green-400' : 'text-white/40'}`}>
                  {passwordRequirements.hasLowerCase ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>One lowercase letter</span>
                </div>
                <div className={`flex items-center gap-2 text-xs ${passwordRequirements.hasNumber ? 'text-green-400' : 'text-white/40'}`}>
                  {passwordRequirements.hasNumber ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>One number</span>
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-white/80 text-sm font-semibold mb-2 block">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full pl-12 pr-12 bg-white/10 border-white/20 text-white rounded-2xl py-6"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {confirmPassword && (
              <div className={`flex items-center gap-2 text-xs mt-2 ${passwordsMatch ? 'text-green-400' : 'text-red-400'}`}>
                {passwordsMatch ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{passwordsMatch ? 'Passwords match' : 'Passwords do not match'}</span>
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            disabled={isLoading || !isPasswordValid || !passwordsMatch}
            className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 text-lg font-semibold disabled:opacity-50"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-transparent text-white/60">or</span>
          </div>
        </div>

        {/* Social Signup */}
        <div className="space-y-3">
          <button
            onClick={() => handleSocialLogin('google')}
            disabled={isLoading}
            className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
          >
            <GoogleIcon />
            <span className="font-medium">Google</span>
          </button>

          <button
            onClick={() => handleSocialLogin('apple')}
            disabled={isLoading}
            className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
          >
            <AppleIcon />
            <span className="font-medium">Apple</span>
          </button>

          <button
            onClick={() => handleSocialLogin('facebook')}
            disabled={isLoading}
            className="w-full backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-center gap-3 transition-all disabled:opacity-50"
          >
            <FacebookIcon />
            <span className="font-medium">Facebook</span>
          </button>
        </div>

        {/* Back to initial */}
        <div className="text-center mt-6">
          <button
            onClick={() => setMode('initial')}
            className="text-white/60 hover:text-white transition-colors text-sm"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}