CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nom text NOT NULL, societe text, email text NOT NULL, telephone text, objet text NOT NULL, message text NOT NULL
);
CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  societe text NOT NULL, nom text NOT NULL, email text NOT NULL, telephone text NOT NULL,
  type_produit text NOT NULL, capacite text NOT NULL, quantite text NOT NULL, couleurs text, message text
);
CREATE TABLE public.appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nom text NOT NULL, societe text, email text NOT NULL, telephone text NOT NULL, date_souhaitee timestamptz NOT NULL, sujet text NOT NULL
);
CREATE TABLE public.job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nom text NOT NULL, email text NOT NULL, telephone text NOT NULL, poste text NOT NULL, cv_path text NOT NULL
);
GRANT ALL ON public.contact_submissions, public.quote_requests, public.appointment_requests, public.job_applications TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;