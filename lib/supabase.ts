import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = "https://gfyzgpwydjbwvthkevko.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdmeXpncHd5ZGpid3Z0aGtldmtvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MzgwNTMsImV4cCI6MjA5MzMxNDA1M30.Nl7GqBanvn76qmevUM1eBu3jHqSgKst89jNon5C43vs"

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ─── Types ────────────────────────────────────────────────────────
export interface Offre {
  id: string
  titre: string
  description: string
  entreprise?: string
  localisation?: string
  type_contrat?: string
  salaire?: string
  experience?: string
  competences?: string
  created_at: string
}

export interface Candidature {
  id: string
  user_id: string
  offre_id: string
  cv_url: string
  status: 'en_attente' | 'accepte' | 'refuse' | 'vue'
  created_at: string
  offres?: Offre
}
