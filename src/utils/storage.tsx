/**
 * Storage utility that provides a unified interface for data persistence
 * Supports both localStorage (for backward compatibility) and Supabase
 * 
 * This allows for gradual migration from localStorage to Supabase
 */

import { supabase } from './supabaseClient';

export type StorageMode = 'localStorage' | 'supabase' | 'hybrid';

// Default to localStorage mode for safety
let currentMode: StorageMode = 'localStorage';

export function setStorageMode(mode: StorageMode) {
  currentMode = mode;
  console.log(`Storage mode set to: ${mode}`);
}

export function getStorageMode(): StorageMode {
  return currentMode;
}

/**
 * Helper to interact with Supabase KV store
 */
async function supabaseGet(key: string): Promise<any> {
  const { data, error } = await supabase
    .from('kv_store_1b0cff78')
    .select('value')
    .eq('key', key)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // No rows returned - key doesn't exist
      return null;
    }
    throw error;
  }

  return data?.value || null;
}

async function supabaseSet(key: string, value: any): Promise<void> {
  const { error } = await supabase
    .from('kv_store_1b0cff78')
    .upsert({ key, value }, { onConflict: 'key' });

  if (error) throw error;
}

async function supabaseDelete(key: string): Promise<void> {
  const { error } = await supabase
    .from('kv_store_1b0cff78')
    .delete()
    .eq('key', key);

  if (error) throw error;
}

/**
 * Get a value from storage
 * In hybrid mode: tries Supabase first, falls back to localStorage
 */
export async function getItem<T>(key: string): Promise<T | null> {
  try {
    if (currentMode === 'localStorage') {
      const value = localStorage.getItem(key);
      console.log(`📦 [Storage] GET from localStorage: ${key}`, value ? '✅ Found' : '❌ Not found');
      return value ? JSON.parse(value) : null;
    }

    if (currentMode === 'supabase') {
      const result = await getFromSupabase<T>(key);
      console.log(`☁️ [Storage] GET from Supabase: ${key}`, result ? '✅ Found' : '❌ Not found');
      return result;
    }

    // Hybrid mode: try Supabase first, fall back to localStorage
    if (currentMode === 'hybrid') {
      try {
        const supabaseResult = await getFromSupabase<T>(key);
        if (supabaseResult !== null) {
          console.log(`☁️ [Storage] GET from Supabase (hybrid): ${key} ✅ Found`);
          return supabaseResult;
        }
      } catch (error) {
        console.warn(`⚠️ [Storage] Supabase GET failed for ${key}, falling back to localStorage:`, error);
      }

      // Fallback to localStorage
      const localValue = localStorage.getItem(key);
      console.log(`📦 [Storage] GET from localStorage (hybrid fallback): ${key}`, localValue ? '✅ Found' : '❌ Not found');
      return localValue ? JSON.parse(localValue) : null;
    }

    return null;
  } catch (error) {
    console.error(`❌ [Storage] GET error for ${key}:`, error);
    return null;
  }
}

/**
 * Set a value in storage
 * In hybrid mode: writes to both Supabase AND localStorage
 */
export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    if (currentMode === 'localStorage') {
      localStorage.setItem(key, JSON.stringify(value));
      console.log(`📦 [Storage] SET to localStorage: ${key} ✅`);
      return;
    }

    if (currentMode === 'supabase' || currentMode === 'hybrid') {
      try {
        await supabaseSet(key, value);
        console.log(`☁️ [Storage] SET to Supabase: ${key} ✅`);
        
        // In hybrid mode, also write to localStorage as backup
        if (currentMode === 'hybrid') {
          localStorage.setItem(key, JSON.stringify(value));
          console.log(`📦 [Storage] SET to localStorage (hybrid backup): ${key} ✅`);
        }
      } catch (error) {
        console.error(`❌ [Storage] Supabase SET failed for key "${key}":`, error);
        
        // In hybrid mode, at least save to localStorage
        if (currentMode === 'hybrid') {
          console.log(`📦 [Storage] Saved to localStorage as fallback for key "${key}"`);
          localStorage.setItem(key, JSON.stringify(value));
        } else {
          throw error;
        }
      }
    }
  } catch (error) {
    console.error(`❌ [Storage] Error setting item "${key}":`, error);
    throw error;
  }
}

/**
 * Remove a value from storage
 */
export async function removeItem(key: string): Promise<void> {
  try {
    if (currentMode === 'localStorage') {
      localStorage.removeItem(key);
      return;
    }

    if (currentMode === 'supabase' || currentMode === 'hybrid') {
      try {
        await supabaseDelete(key);
        
        // In hybrid mode, also remove from localStorage
        if (currentMode === 'hybrid') {
          localStorage.removeItem(key);
        }
      } catch (error) {
        console.error(`Supabase delete failed for key "${key}":`, error);
        
        // In hybrid mode, at least remove from localStorage
        if (currentMode === 'hybrid') {
          localStorage.removeItem(key);
        } else {
          throw error;
        }
      }
    }
  } catch (error) {
    console.error(`Error removing item "${key}":`, error);
    throw error;
  }
}

/**
 * Clear all data from storage
 */
export async function clear(): Promise<void> {
  try {
    if (currentMode === 'localStorage') {
      localStorage.clear();
      return;
    }

    if (currentMode === 'supabase' || currentMode === 'hybrid') {
      console.warn('Clear operation for Supabase not implemented - would delete ALL data');
      
      // For safety, only clear localStorage in hybrid mode
      if (currentMode === 'hybrid') {
        localStorage.clear();
      }
    }
  } catch (error) {
    console.error('Error clearing storage:', error);
    throw error;
  }
}

/**
 * Migrate a specific key from localStorage to Supabase
 */
export async function migrateKeyToSupabase(key: string): Promise<boolean> {
  try {
    const localValue = localStorage.getItem(key);
    if (!localValue) {
      console.log(`No localStorage value found for key "${key}"`);
      return false;
    }

    const parsedValue = JSON.parse(localValue);
    await supabaseSet(key, parsedValue);
    
    console.log(`Successfully migrated key "${key}" to Supabase`);
    return true;
  } catch (error) {
    console.error(`Failed to migrate key "${key}" to Supabase:`, error);
    return false;
  }
}

/**
 * Migrate all localStorage data to Supabase
 */
export async function migrateAllToSupabase(): Promise<{
  success: number;
  failed: number;
  keys: string[];
}> {
  const results = {
    success: 0,
    failed: 0,
    keys: [] as string[],
  };

  try {
    // Get all localStorage keys
    const keys = Object.keys(localStorage);
    
    for (const key of keys) {
      const migrated = await migrateKeyToSupabase(key);
      if (migrated) {
        results.success++;
        results.keys.push(key);
      } else {
        results.failed++;
      }
    }

    console.log('Migration complete:', results);
    return results;
  } catch (error) {
    console.error('Error during migration:', error);
    return results;
  }
}

/**
 * Helper function to get a value from Supabase
 */
async function getFromSupabase<T>(key: string): Promise<T | null> {
  const { data, error } = await supabase
    .from('kv_store_1b0cff78')
    .select('value')
    .eq('key', key)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // No rows returned - key doesn't exist
      return null;
    }
    throw error;
  }

  return data?.value || null;
}

/**
 * Get a comprehensive health check of data across localStorage and Supabase
 */
export async function getDataHealthCheck(): Promise<{
  mode: StorageMode;
  localStorage: { keys: string[]; count: number };
  supabase: { keys: string[]; count: number };
  inBoth: string[];
  onlyInLocal: string[];
  onlyInSupabase: string[];
}> {
  const localKeys = Object.keys(localStorage);
  
  // Get all Supabase keys
  let supabaseKeys: string[] = [];
  try {
    const { data, error } = await supabase
      .from('kv_store_1b0cff78')
      .select('key');
    
    if (!error && data) {
      supabaseKeys = data.map((row: any) => row.key);
    }
  } catch (error) {
    console.error('Failed to fetch Supabase keys:', error);
  }
  
  // Find what's where
  const inBoth = localKeys.filter(k => supabaseKeys.includes(k));
  const onlyInLocal = localKeys.filter(k => !supabaseKeys.includes(k));
  const onlyInSupabase = supabaseKeys.filter(k => !localKeys.includes(k));
  
  return {
    mode: currentMode,
    localStorage: {
      keys: localKeys,
      count: localKeys.length
    },
    supabase: {
      keys: supabaseKeys,
      count: supabaseKeys.length
    },
    inBoth,
    onlyInLocal,
    onlyInSupabase
  };
}