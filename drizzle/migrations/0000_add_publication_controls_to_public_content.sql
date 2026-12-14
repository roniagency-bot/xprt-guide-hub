ALTER TABLE public.state_rules
  ADD COLUMN is_published boolean NOT NULL DEFAULT true;

ALTER TABLE public.faq_categories
  ADD COLUMN is_published boolean NOT NULL DEFAULT true;

ALTER TABLE public.internal_cta_links
  ADD COLUMN is_published boolean NOT NULL DEFAULT true;

ALTER TABLE public.service_categories
  ADD COLUMN is_published boolean NOT NULL DEFAULT true;

COMMENT ON COLUMN public.state_rules.is_published IS 'Controls whether this public content row is visible to visitors.';
COMMENT ON COLUMN public.faq_categories.is_published IS 'Controls whether this public content row is visible to visitors.';
COMMENT ON COLUMN public.internal_cta_links.is_published IS 'Controls whether this public content row is visible to visitors.';
COMMENT ON COLUMN public.service_categories.is_published IS 'Controls whether this public content row is visible to visitors.';

DROP POLICY "Public read state_rules" ON public.state_rules;
CREATE POLICY "Public read state_rules"
  ON public.state_rules
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY "Public read faq_categories" ON public.faq_categories;
CREATE POLICY "Public read faq_categories"
  ON public.faq_categories
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY "Public read internal_cta_links" ON public.internal_cta_links;
CREATE POLICY "Public read internal_cta_links"
  ON public.internal_cta_links
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY "Public read service_categories" ON public.service_categories;
CREATE POLICY "Public read service_categories"
  ON public.service_categories
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);