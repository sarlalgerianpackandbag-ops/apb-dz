CREATE TABLE public.quote_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id uuid NOT NULL REFERENCES public.quote_requests(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  actor_id uuid,
  actor_email text,
  kind text NOT NULL CHECK (kind IN ('statut','note')),
  old_value text,
  new_value text
);
CREATE INDEX quote_events_quote_idx ON public.quote_events(quote_id, created_at);
GRANT SELECT ON public.quote_events TO authenticated;
GRANT ALL ON public.quote_events TO service_role;
ALTER TABLE public.quote_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "admins read events" ON public.quote_events FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.log_quote_changes()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _email text;
BEGIN
  SELECT email INTO _email FROM auth.users WHERE id = auth.uid();
  IF NEW.statut IS DISTINCT FROM OLD.statut THEN
    INSERT INTO public.quote_events (quote_id, actor_id, actor_email, kind, old_value, new_value)
    VALUES (NEW.id, auth.uid(), _email, 'statut', OLD.statut, NEW.statut);
  END IF;
  IF NEW.notes_internes IS DISTINCT FROM OLD.notes_internes THEN
    INSERT INTO public.quote_events (quote_id, actor_id, actor_email, kind, old_value, new_value)
    VALUES (NEW.id, auth.uid(), _email, 'note', OLD.notes_internes, NEW.notes_internes);
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER quote_requests_log AFTER UPDATE ON public.quote_requests
FOR EACH ROW EXECUTE FUNCTION public.log_quote_changes();