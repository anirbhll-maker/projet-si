import { supabase } from '@/lib/supabase'

export async function getOffres() {
  const { data, error } = await supabase
    .from('offres')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function getOffreById(id: string) {
  const { data, error } = await supabase
    .from('offres')
    .select('*')
    .eq('id', id)
    .single()
  return { data, error }
}

export async function getCandidaturesByUser(userId: string) {
  const { data, error } = await supabase
    .from('candidatures')
    .select(`*, offres (id, titre, description, entreprise, localisation, type_contrat)`)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function checkDejaPostule(userId: string, offreId: string) {
  const { data, error } = await supabase
    .from('candidatures')
    .select('id')
    .eq('user_id', userId)
    .eq('offre_id', offreId)
    .maybeSingle()
  return { data, error }
}

export async function uploadCV(userId: string, file: File) {
  const ext = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${ext}`

  const { error } = await supabase.storage
    .from('cv-files')
    .upload(fileName, file, { upsert: true })

  if (error) return { url: null, error }

  const { data: urlData } = supabase.storage
    .from('cv-files')
    .getPublicUrl(fileName)

  return { url: urlData.publicUrl, error: null }
}

export async function postuler(userId: string, offreId: string, cvUrl: string) {
  const { data, error } = await supabase
    .from('candidatures')
    .insert([{ user_id: userId, offre_id: offreId, cv_url: cvUrl, status: 'en_attente' }])
    .select()
    .single()
  return { data, error }
}
