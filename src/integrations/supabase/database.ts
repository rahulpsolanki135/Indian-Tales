// Enhanced database utilities for Supabase
import { supabase } from './client';
import type { Database } from './types';

export type Table = keyof Database['public']['Tables'];
export type Row<T extends Table> = Database['public']['Tables'][T]['Row'];
export type Insert<T extends Table> = Database['public']['Tables'][T]['Insert'];
export type Update<T extends Table> = Database['public']['Tables'][T]['Update'];

export class SupabaseDB {
  /**
   * Generic select query with type safety
   */
  static async select<T extends Table>(
    table: T,
    options?: {
      columns?: string;
      filters?: Record<string, any>;
      order?: { column: string; ascending?: boolean };
      limit?: number;
      offset?: number;
    }
  ) {
    try {
      let query = supabase.from(table).select(options?.columns || '*');

      // Apply filters
      if (options?.filters) {
        Object.entries(options.filters).forEach(([key, value]) => {
          query = query.eq(key, value);
        });
      }

      // Apply ordering
      if (options?.order) {
        query = query.order(options.order.column, { 
          ascending: options.order.ascending ?? true 
        });
      }

      // Apply pagination
      if (options?.limit) {
        query = query.limit(options.limit);
      }
      if (options?.offset) {
        query = query.range(options.offset, (options.offset + (options?.limit || 10)) - 1);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      return { data: data as Row<T>[], error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  /**
   * Generic insert with type safety
   */
  static async insert<T extends Table>(table: T, data: Insert<T> | Insert<T>[]) {
    try {
      const { data: insertedData, error } = await supabase
        .from(table)
        .insert(data)
        .select();
      
      if (error) throw error;
      return { data: insertedData as Row<T>[], error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  /**
   * Generic update with type safety
   */
  static async update<T extends Table>(
    table: T, 
    data: Update<T>, 
    filters: Record<string, any>
  ) {
    try {
      let query = supabase.from(table).update(data);

      // Apply filters
      Object.entries(filters).forEach(([key, value]) => {
        query = query.eq(key, value);
      });

      const { data: updatedData, error } = await query.select();
      
      if (error) throw error;
      return { data: updatedData as Row<T>[], error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  /**
   * Generic delete with type safety
   */
  static async delete<T extends Table>(table: T, filters: Record<string, any>) {
    try {
      let query = supabase.from(table).delete();

      // Apply filters
      Object.entries(filters).forEach(([key, value]) => {
        query = query.eq(key, value);
      });

      const { data, error } = await query.select();
      
      if (error) throw error;
      return { data: data as Row<T>[], error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  /**
   * Real-time subscription (Note: Requires proper table setup in Supabase)
   */
  static subscribe<T extends Table>(
    table: T,
    callback: (payload: any) => void,
    options?: {
      event?: 'INSERT' | 'UPDATE' | 'DELETE' | '*';
      filters?: Record<string, any>;
    }
  ) {
    const channel = supabase.channel(`${table}_changes`);
    
    // Note: Real-time subscriptions require tables to exist
    // This is a placeholder that will work once you have tables
    const subscription = channel
      .on('broadcast', { event: `${table}_change` }, callback)
      .subscribe();

    return subscription;
  }

  /**
   * Storage utilities
   */
  static storage = {
    /**
     * Upload file to storage bucket
     */
    upload: async (bucketName: string, filePath: string, file: File) => {
      try {
        const { data, error } = await supabase.storage
          .from(bucketName)
          .upload(filePath, file);
        
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    /**
     * Download file from storage bucket
     */
    download: async (bucketName: string, filePath: string) => {
      try {
        const { data, error } = await supabase.storage
          .from(bucketName)
          .download(filePath);
        
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    /**
     * Get public URL for file
     */
    getPublicUrl: (bucketName: string, filePath: string) => {
      const { data } = supabase.storage
        .from(bucketName)
        .getPublicUrl(filePath);
      
      return data.publicUrl;
    },

    /**
     * Delete file from storage
     */
    remove: async (bucketName: string, filePaths: string[]) => {
      try {
        const { data, error } = await supabase.storage
          .from(bucketName)
          .remove(filePaths);
        
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error };
      }
    }
  }

  /**
   * Get table count
   */
  static async count<T extends Table>(table: T, filters?: Record<string, any>) {
    try {
      let query = supabase.from(table).select('*', { count: 'exact', head: true });

      // Apply filters
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value);
        });
      }

      const { count, error } = await query;
      
      if (error) throw error;
      return { count, error: null };
    } catch (error) {
      return { count: null, error };
    }
  }
}