CREATE TABLE IF NOT EXISTS public.case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Websites',
  industry text NOT NULL DEFAULT '',
  tag text NOT NULL DEFAULT '',
  is_featured boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT true,
  hero_metric text NOT NULL DEFAULT '',
  hero_metric_label text NOT NULL DEFAULT '',
  timeline text NOT NULL DEFAULT '',
  accent text NOT NULL DEFAULT 'cyan',
  problem text NOT NULL DEFAULT '',
  solution text NOT NULL DEFAULT '',
  result text NOT NULL DEFAULT '',
  impact_stats jsonb NOT NULL DEFAULT '[]'::jsonb,
  stack jsonb NOT NULL DEFAULT '[]'::jsonb,
  preview_url text NOT NULL DEFAULT '',
  image_url text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published case studies" ON public.case_studies;
CREATE POLICY "Public can read published case studies"
  ON public.case_studies
  FOR SELECT
  USING (is_published = true);

DROP POLICY IF EXISTS "Authenticated users can manage case studies" ON public.case_studies;
CREATE POLICY "Authenticated users can manage case studies"
  ON public.case_studies
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
