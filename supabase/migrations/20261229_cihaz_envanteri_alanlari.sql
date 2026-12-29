-- MILGÖZ: cihaz envanteri ortak ve tür bazlı teknik alanları
ALTER TABLE public.cihazlar
  ADD COLUMN IF NOT EXISTS brand text,
  ADD COLUMN IF NOT EXISTS garanti_bitis date,
  ADD COLUMN IF NOT EXISTS ip_adresi text,
  ADD COLUMN IF NOT EXISTS mac_adresi text,
  ADD COLUMN IF NOT EXISTS teknik_bilgiler jsonb NOT NULL DEFAULT '{}'::jsonb;
