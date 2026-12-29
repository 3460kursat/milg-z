-- MILGOZ: Firma kartı alanları ve kayıt sihirbazı
ALTER TABLE public.firmalar
  ADD COLUMN IF NOT EXISTS firma_turu text,
  ADD COLUMN IF NOT EXISTS vergi_no text,
  ADD COLUMN IF NOT EXISTS vergi_dairesi text,
  ADD COLUMN IF NOT EXISTS sektor text,
  ADD COLUMN IF NOT EXISTS website text,
  ADD COLUMN IF NOT EXISTS yetkili_gorevi text,
  ADD COLUMN IF NOT EXISTS alternatif_telefon text,
  ADD COLUMN IF NOT EXISTS email text,
  ADD COLUMN IF NOT EXISTS il text,
  ADD COLUMN IF NOT EXISTS ilce text,
  ADD COLUMN IF NOT EXISTS posta_kodu text,
  ADD COLUMN IF NOT EXISTS harita_url text,
  ADD COLUMN IF NOT EXISTS durum text NOT NULL DEFAULT 'aktif';
