// Main Supabase integration exports
import { supabase } from './client';
export { supabase } from './client';
export { SupabaseAuth } from './auth';
export { SupabaseDB } from './database';
export type { Database, Tables, TablesInsert, TablesUpdate, Json } from './types';

// Re-export commonly used types from supabase-js
export type { 
  User, 
  Session, 
  AuthError, 
  PostgrestError,
  RealtimeChannel,
  RealtimePostgresChangesPayload 
} from '@supabase/supabase-js';

// Helper types for the application
export interface SupabaseConfig {
  url: string;
  anonKey: string;
  projectId: string;
}

export const supabaseConfig: SupabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '',
  projectId: import.meta.env.VITE_SUPABASE_PROJECT_ID || '',
};

// Connection test utility
export const testSupabaseConnection = async () => {
  try {
    // Test basic connection by checking auth state
    const { data: { session }, error } = await supabase.auth.getSession();
    
    return { 
      connected: true, 
      error: null,
      hasSession: !!session,
      config: {
        url: supabaseConfig.url,
        hasKey: !!supabaseConfig.anonKey,
        projectId: supabaseConfig.projectId
      }
    };
  } catch (err) {
    return { 
      connected: false, 
      error: err,
      hasSession: false,
      config: {
        url: supabaseConfig.url,
        hasKey: !!supabaseConfig.anonKey,
        projectId: supabaseConfig.projectId
      }
    };
  }
};