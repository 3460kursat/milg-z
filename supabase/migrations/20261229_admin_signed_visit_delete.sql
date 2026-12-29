-- Yönetici (admins tablosu veya admin_roles.yonetici) imzalı servis formunu silebilir.
-- İmza koruması ve diğer veri doğrulamaları aynen devam eder.
CREATE OR REPLACE FUNCTION public.guard_signed_visit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  IF TG_OP = 'DELETE' THEN
    IF COALESCE(OLD.imza, '') <> '' THEN
      IF NOT (
        public.is_admin()
        OR EXISTS (
          SELECT 1
          FROM public.admin_roles ar
          WHERE ar.user_id = auth.uid()
            AND ar.role = 'yonetici'
        )
      ) THEN
        RAISE EXCEPTION 'İmzalanmış servis formunu yalnızca yönetici silebilir.';
      END IF;
    END IF;
    RETURN OLD;
  END IF;

  IF TG_OP = 'UPDATE' AND COALESCE(OLD.imza, '') <> '' THEN
    RAISE EXCEPTION 'İmzalanmış servis formu kilitlidir. Yeni bir düzeltme ziyareti oluşturun.';
  END IF;

  IF NEW.cihaz_id IS NOT NULL AND NOT EXISTS (
    SELECT 1
    FROM public.cihazlar c
    WHERE c.id = NEW.cihaz_id
      AND c.firma_id = NEW.firma_id
  ) THEN
    RAISE EXCEPTION 'Seçilen cihaz bu firmaya ait değil.';
  END IF;

  IF NEW.durum = 'tamamlandi'
     AND (
       COALESCE(NEW.imza, '') = ''
       OR COALESCE(NEW.teknisyen_imza, '') = ''
     ) THEN
    RAISE EXCEPTION 'Tamamlanan servis formunda müşteri ve teknisyen imzaları zorunludur.';
  END IF;

  RETURN NEW;
END;
$function$;
