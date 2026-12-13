BEGIN;

-- Allow visitors to browse the shared ecosystem.

GRANT SELECT ON public.animal_catalogue
TO anon, authenticated;

GRANT SELECT ON public.planet_residents
TO anon, authenticated;

-- Allow public reading of supported animal types.

CREATE POLICY "Visitors can read animal catalogue"
ON public.animal_catalogue
FOR SELECT
TO anon, authenticated
USING (true);

-- Allow public reading of the shared population.

CREATE POLICY "Visitors can view shared residents"
ON public.planet_residents
FOR SELECT
TO anon, authenticated
USING (true);

-- Allow authenticated visitors to check their own contribution.

GRANT EXECUTE ON FUNCTION
    public.get_contribution_status()
TO authenticated;

-- Allow everyone to view aggregate ecosystem statistics.

GRANT EXECUTE ON FUNCTION
    public.get_planet_statistics()
TO anon, authenticated;

-- Contribution execution is granted by Migration 005,
-- after server-side habitat enforcement is installed.

COMMIT;
