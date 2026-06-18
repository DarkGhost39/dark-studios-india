import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Reel = {
  id: string
  url: string
  title: string | null
  created_at: string
}

export type TeamMember = {
  id: string
  name: string
  role: string
  photo_url: string | null
  display_order: number
  created_at: string
}

export type SiteConfig = {
  key: string
  value: string
}
