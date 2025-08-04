import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          role: string
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          role?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string
          avatar_url?: string | null
          updated_at?: string
        }
      }
      businesses: {
        Row: {
          id: string
          name: string
          description: string | null
          category: string
          address: string
          phone: string | null
          email: string | null
          website: string | null
          hours: string | null
          image_url: string | null
          owner_id: string | null
          verified: boolean
          rating: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          category: string
          address: string
          phone?: string | null
          email?: string | null
          website?: string | null
          hours?: string | null
          image_url?: string | null
          owner_id?: string | null
          verified?: boolean
          rating?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          description?: string | null
          category?: string
          address?: string
          phone?: string | null
          email?: string | null
          website?: string | null
          hours?: string | null
          image_url?: string | null
          verified?: boolean
          rating?: number
          updated_at?: string
        }
      }
      articles: {
        Row: {
          id: string
          title: string
          content: string
          excerpt: string | null
          image_url: string | null
          author_id: string | null
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          excerpt?: string | null
          image_url?: string | null
          author_id?: string | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          content?: string
          excerpt?: string | null
          image_url?: string | null
          published?: boolean
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          description: string
          date_time: string
          location: string
          image_url: string | null
          organizer_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          date_time: string
          location: string
          image_url?: string | null
          organizer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string
          date_time?: string
          location?: string
          image_url?: string | null
          updated_at?: string
        }
      }
    }
  }
}