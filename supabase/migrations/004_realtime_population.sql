BEGIN;

-- Publish changes to the shared wildlife population.
-- Private visitor contribution history remains excluded.

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_publication_tables
        WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = 'planet_residents'
    ) THEN
        ALTER PUBLICATION supabase_realtime
        ADD TABLE public.planet_residents;
    END IF;
END;
$$;

COMMIT;
