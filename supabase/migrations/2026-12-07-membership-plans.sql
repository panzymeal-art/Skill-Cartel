-- Skill Cartel membership plan metadata
-- Run once in Supabase SQL Editor before deploying the updated Worker.
ALTER TABLE public.access_grants
  ADD COLUMN IF NOT EXISTS plan_code text,
  ADD COLUMN IF NOT EXISTS price_pkr integer,
  ADD COLUMN IF NOT EXISTS payment_verified boolean NOT NULL DEFAULT false;

ALTER TABLE public.access_grants
  ADD CONSTRAINT access_grants_plan_code_check
  CHECK (plan_code IS NULL OR plan_code IN ('BASIC', 'PREMIUM'));

ALTER TABLE public.access_grants
  ADD CONSTRAINT access_grants_price_pkr_check
  CHECK (price_pkr IS NULL OR price_pkr IN (800, 1300));

COMMENT ON COLUMN public.access_grants.plan_code IS 'BASIC (one year) or PREMIUM (lifetime); null for legacy grants.';
COMMENT ON COLUMN public.access_grants.price_pkr IS 'Manually verified one-time payment amount in PKR.';
COMMENT ON COLUMN public.access_grants.payment_verified IS 'True only after the administrator confirms receipt of payment.';
