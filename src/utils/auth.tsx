import { supabase } from './supabaseClient';

export type AuthProvider = 'email' | 'google' | 'apple' | 'facebook';

export interface AuthSession {
  userId: string;
  email: string;
  accessToken: string;
  provider: AuthProvider;
}

/**
 * Sign up a new user with email and password
 * 
 * IMPORTANT: For this to work without email confirmation, you need to:
 * 1. Go to Supabase Dashboard → Authentication → Providers → Email
 * 2. DISABLE "Confirm email" option
 * 
 * Otherwise users will need to confirm their email before they can login.
 */
export async function signUp(email: string, password: string): Promise<{
  success: boolean;
  session?: AuthSession;
  error?: string;
  needsConfirmation?: boolean;
}> {
  try {
    console.log('🔐 [Auth] Starting signup for:', email);
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
      }
    });

    if (error) {
      console.error('❌ [Auth] Signup error:', error);
      return { success: false, error: error.message };
    }

    // Supabase may return a user but no session if email confirmation is required
    if (!data.user) {
      console.error('❌ [Auth] Signup failed - no user returned');
      return { success: false, error: 'Signup failed - please try again' };
    }

    // Check if we got a session (email confirmation disabled) or not (confirmation required)
    if (!data.session) {
      console.log('⏳ [Auth] Signup successful but email confirmation is required');
      console.log('ℹ️ [Auth] User needs to check their email before logging in');
      
      return {
        success: true,
        needsConfirmation: true,
        error: 'Account created! Please check your email to confirm your account before logging in. (To disable this in dev: Supabase Dashboard → Authentication → Providers → Email → Disable "Confirm email")'
      };
    }

    console.log('✅ [Auth] Signup successful with immediate session:', data.user.id);

    return {
      success: true,
      needsConfirmation: false,
      session: {
        userId: data.user.id,
        email: data.user.email!,
        accessToken: data.session.access_token,
        provider: 'email',
      },
    };
  } catch (error: any) {
    console.error('❌ [Auth] Signup exception:', error);
    return { success: false, error: error.message || 'Signup failed' };
  }
}

/**
 * Sign in an existing user with email and password
 */
export async function signIn(email: string, password: string): Promise<{
  success: boolean;
  session?: AuthSession;
  error?: string;
}> {
  try {
    console.log('🔐 [Auth] Starting signin for:', email);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('❌ [Auth] Signin error:', error);
      return { success: false, error: error.message };
    }

    if (!data.user || !data.session) {
      console.error('❌ [Auth] Signin failed - no user or session returned');
      return { success: false, error: 'Login failed - please try again' };
    }

    console.log('✅ [Auth] Signin successful:', data.user.id);

    return {
      success: true,
      session: {
        userId: data.user.id,
        email: data.user.email!,
        accessToken: data.session.access_token,
        provider: 'email',
      },
    };
  } catch (error: any) {
    console.error('❌ [Auth] Signin exception:', error);
    return { success: false, error: error.message || 'Login failed' };
  }
}

/**
 * Sign in with OAuth provider (Google, Apple, Facebook)
 */
export async function signInWithOAuth(provider: 'google' | 'apple' | 'facebook'): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    console.log(`🔐 [Auth] Starting OAuth signin with ${provider}`);
    
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      console.error(`❌ [Auth] OAuth signin error for ${provider}:`, error);
      return { success: false, error: error.message };
    }

    console.log(`✅ [Auth] OAuth redirect initiated for ${provider}`);
    
    // OAuth redirects to the provider, then back to our app
    // Session will be available after redirect
    return { success: true };
  } catch (error: any) {
    console.error(`❌ [Auth] OAuth exception for ${provider}:`, error);
    return { success: false, error: error.message || 'OAuth login failed' };
  }
}

/**
 * Get current session if user is already logged in
 */
export async function getCurrentSession(): Promise<AuthSession | null> {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.error('❌ [Auth] Get session error:', error);
      return null;
    }

    if (!data.session) {
      console.log('📭 [Auth] No active session found');
      return null;
    }

    console.log('✅ [Auth] Active session found:', data.session.user.id);

    // Determine provider from session metadata
    const provider = (data.session.user.app_metadata?.provider as AuthProvider) || 'email';

    return {
      userId: data.session.user.id,
      email: data.session.user.email!,
      accessToken: data.session.access_token,
      provider,
    };
  } catch (error: any) {
    console.error('❌ [Auth] Get session exception:', error);
    return null;
  }
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    console.log('🔐 [Auth] Starting signout');
    
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('❌ [Auth] Signout error:', error);
      return { success: false, error: error.message };
    }

    console.log('✅ [Auth] Signout successful');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [Auth] Signout exception:', error);
    return { success: false, error: error.message || 'Signout failed' };
  }
}

/**
 * Get the current user's ID (for associating data with users)
 */
export async function getCurrentUserId(): Promise<string | null> {
  const session = await getCurrentSession();
  return session?.userId || null;
}

/**
 * Send password reset email
 */
export async function resetPassword(email: string): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    console.log('🔐 [Auth] Sending password reset email to:', email);
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      console.error('❌ [Auth] Password reset error:', error);
      return { success: false, error: error.message };
    }

    console.log('✅ [Auth] Password reset email sent');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [Auth] Password reset exception:', error);
    return { success: false, error: error.message || 'Password reset failed' };
  }
}

/**
 * Listen for auth state changes
 */
export function onAuthStateChange(
  callback: (session: AuthSession | null) => void
) {
  return supabase.auth.onAuthStateChange((_event, session) => {
    if (!session) {
      callback(null);
      return;
    }

    const provider = (session.user.app_metadata?.provider as AuthProvider) || 'email';
    
    callback({
      userId: session.user.id,
      email: session.user.email!,
      accessToken: session.access_token,
      provider,
    });
  });
}