-- ============================================================
-- TALENT DZ — Configuration Supabase complète
-- Copiez-collez CE FICHIER dans : Supabase > SQL Editor > New Query
-- ============================================================

-- ─── 1. TABLES ───────────────────────────────────────────────

-- Table candidats (profil étendu des utilisateurs)
CREATE TABLE IF NOT EXISTS public.candidats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  nom text,
  prenom text,
  email text,
  telephone text,
  created_at timestamptz DEFAULT now()
);

-- Table offres
CREATE TABLE IF NOT EXISTS public.offres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titre text NOT NULL,
  description text NOT NULL,
  entreprise text,
  localisation text,
  type_contrat text CHECK (type_contrat IN ('CDI','CDD','Stage','Freelance')),
  salaire text,
  experience text,
  competences text,
  created_at timestamptz DEFAULT now()
);

-- Table candidatures
CREATE TABLE IF NOT EXISTS public.candidatures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  offre_id uuid REFERENCES public.offres(id) ON DELETE CASCADE NOT NULL,
  cv_url text NOT NULL,
  status text DEFAULT 'en_attente' CHECK (status IN ('en_attente','accepte','refuse','vue')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, offre_id)
);

-- ─── 2. POLITIQUES RLS ───────────────────────────────────────

-- Activer RLS sur toutes les tables
ALTER TABLE public.candidats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offres ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidatures ENABLE ROW LEVEL SECURITY;

-- Supprimer les anciennes politiques si elles existent
DROP POLICY IF EXISTS "offres_select_public" ON public.offres;
DROP POLICY IF EXISTS "candidats_select_own" ON public.candidats;
DROP POLICY IF EXISTS "candidats_insert_own" ON public.candidats;
DROP POLICY IF EXISTS "candidats_update_own" ON public.candidats;
DROP POLICY IF EXISTS "candidatures_select_own" ON public.candidatures;
DROP POLICY IF EXISTS "candidatures_insert_own" ON public.candidatures;

-- OFFRES : lecture publique (tout le monde peut voir les offres)
CREATE POLICY "offres_select_public"
  ON public.offres FOR SELECT
  USING (true);

-- CANDIDATS : chaque utilisateur gère son propre profil
CREATE POLICY "candidats_select_own"
  ON public.candidats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "candidats_insert_own"
  ON public.candidats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "candidats_update_own"
  ON public.candidats FOR UPDATE
  USING (auth.uid() = user_id);

-- CANDIDATURES : chaque utilisateur voit et crée ses propres candidatures
CREATE POLICY "candidatures_select_own"
  ON public.candidatures FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "candidatures_insert_own"
  ON public.candidatures FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ─── 3. STORAGE BUCKET cv-files ──────────────────────────────

-- Créer le bucket (public pour que les URLs soient accessibles)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'cv-files',
  'cv-files',
  true,
  5242880, -- 5 Mo
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO NOTHING;

-- Supprimer les anciennes politiques storage
DROP POLICY IF EXISTS "cv_upload_authenticated" ON storage.objects;
DROP POLICY IF EXISTS "cv_read_public" ON storage.objects;
DROP POLICY IF EXISTS "cv_delete_own" ON storage.objects;

-- Permettre aux utilisateurs connectés d'uploader leur CV
CREATE POLICY "cv_upload_authenticated"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'cv-files'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Lecture publique des CVs (pour les recruteurs)
CREATE POLICY "cv_read_public"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cv-files');

-- Permettre aux utilisateurs de supprimer leur propre CV
CREATE POLICY "cv_delete_own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'cv-files'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- ─── 4. DONNÉES DE TEST (optionnel, supprimez si pas besoin) ──

INSERT INTO public.offres (titre, description, entreprise, localisation, type_contrat, salaire, experience, competences)
VALUES
  (
    'Développeur Full Stack React/Node.js',
    'Nous recherchons un développeur Full Stack passionné pour rejoindre notre équipe dynamique à Alger. Vous travaillerez sur des projets innovants pour des clients nationaux et internationaux.',
    'Sonatrach Digital',
    'Alger',
    'CDI',
    '80 000 - 120 000 DA/mois',
    '2-3 ans',
    'React, Node.js, PostgreSQL, Docker, Git'
  ),
  (
    'Designer UX/UI Senior',
    'Rejoignez notre studio créatif en tant que Designer UX/UI Senior. Vous serez responsable de la conception des interfaces et de l'expérience utilisateur de nos produits SaaS.',
    'Algérie Télécom',
    'Oran',
    'CDI',
    '100 000 - 150 000 DA/mois',
    '3-5 ans',
    'Figma, Adobe XD, Sketch, Prototypage, User Research'
  ),
  (
    'Ingénieur Data Science',
    'Nous cherchons un Data Scientist pour analyser nos données et développer des modèles prédictifs qui améliorent nos services bancaires.',
    'Banque Nationale d''Algérie',
    'Alger',
    'CDI',
    '120 000 - 180 000 DA/mois',
    '2-4 ans',
    'Python, TensorFlow, scikit-learn, SQL, Power BI'
  ),
  (
    'Développeur Mobile Flutter',
    'Stage de fin d'études pour développer des applications mobiles cross-platform avec Flutter. Encadrement par une équipe senior.',
    'Djezzy',
    'Alger',
    'Stage',
    '30 000 DA/mois',
    'Étudiant / Junior',
    'Flutter, Dart, Firebase, APIs REST'
  ),
  (
    'Chef de Projet IT',
    'Pilotez nos projets de transformation digitale de bout en bout. Coordination des équipes techniques et fonctionnelles.',
    'Cevital',
    'Béjaïa',
    'CDI',
    '150 000 - 200 000 DA/mois',
    '5+ ans',
    'PMP, Agile/Scrum, JIRA, Communication, Leadership'
  ),
  (
    'Développeur Backend Python',
    'Mission freelance de 3 mois pour développer des APIs REST pour notre plateforme e-commerce. Travail à distance possible.',
    'Yassir Tech',
    'Alger / Remote',
    'Freelance',
    '2 000 - 3 000 DA/jour',
    '1-2 ans',
    'Python, Django/FastAPI, PostgreSQL, Docker, AWS'
  )
ON CONFLICT DO NOTHING;
