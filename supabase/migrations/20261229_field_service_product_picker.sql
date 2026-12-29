-- Saha servis akışında ziyaret kaydına kontrol edilecek katalog ürünlerini ekle.
-- Mevcut servis kayıtları korunur; yeni alan boş ürün listesiyle başlar.
ALTER TABLE public.ziyaretler
  ADD COLUMN IF NOT EXISTS secili_urunler jsonb NOT NULL DEFAULT '[]'::jsonb;

-- Teknisyenin sahada yeni firma kaydı açabilmesine izin ver.
-- Firma güncelleme yetkisi servis yöneticisinde kalır.
DROP POLICY IF EXISTS firmalar_technician_insert ON public.firmalar;
CREATE POLICY firmalar_technician_insert ON public.firmalar
FOR INSERT TO authenticated
WITH CHECK (public.has_role(ARRAY['teknisyen']));


-- Teknisyenin sahada yeni cihaz kaydı açabilmesine izin ver.
-- Mevcut cihaz güncelleme yetkisi servis yöneticisinde kalır.
DROP POLICY IF EXISTS cihazlar_technician_insert ON public.cihazlar;
CREATE POLICY cihazlar_technician_insert ON public.cihazlar
FOR INSERT TO authenticated
WITH CHECK (public.has_role(ARRAY['teknisyen']));
