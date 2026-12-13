BEGIN;

-- Process one wildlife contribution per visitor identity.

CREATE OR REPLACE FUNCTION public.contribute_animal(
    p_animal TEXT,
    p_angle DOUBLE PRECISION
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_visitor UUID;
    v_animal TEXT;
    v_contribution_id BIGINT;
    v_resident_id BIGINT;
    v_population INTEGER;
    v_slot SMALLINT;
    v_removed_id BIGINT;
    v_removed_name TEXT;
BEGIN
    v_visitor := auth.uid();

    IF v_visitor IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    v_animal := lower(trim(p_animal));

    IF NOT EXISTS (
        SELECT 1
        FROM public.animal_catalogue
        WHERE name = v_animal
    ) THEN
        RAISE EXCEPTION 'Unsupported animal type';
    END IF;

    IF p_angle IS NULL
       OR NOT (p_angle >= 0 AND p_angle < 360)
    THEN
        RAISE EXCEPTION 'Invalid spawn angle';
    END IF;

    -- Serialize population-changing operations.

    PERFORM pg_catalog.pg_advisory_xact_lock(12042026);

    -- Prevent visitors from contributing more than once.

    IF EXISTS (
        SELECT 1
        FROM public.visitor_contributions
        WHERE visitor_id = v_visitor
    ) THEN
        RETURN jsonb_build_object(
            'success', false,
            'reason', 'already_contributed'
        );
    END IF;

    -- Retain the permanent contribution history.

    INSERT INTO public.visitor_contributions (
        visitor_id,
        animal_name
    )
    VALUES (
        v_visitor,
        v_animal
    )
    RETURNING contribution_id
    INTO v_contribution_id;

    SELECT COUNT(*)
    INTO v_population
    FROM public.planet_residents;

    -- Replace the oldest resident when the planet is full.

    IF v_population >= 20 THEN

        SELECT id, name, population_slot
        INTO v_removed_id, v_removed_name, v_slot
        FROM public.planet_residents
        ORDER BY contribution_id ASC
        LIMIT 1;

        DELETE FROM public.planet_residents
        WHERE id = v_removed_id;

    ELSE

        SELECT slot::SMALLINT
        INTO v_slot
        FROM pg_catalog.generate_series(1, 20) AS slots(slot)
        WHERE NOT EXISTS (
            SELECT 1
            FROM public.planet_residents AS resident
            WHERE resident.population_slot = slots.slot
        )
        ORDER BY slot
        LIMIT 1;

    END IF;

    IF v_slot IS NULL THEN
        RAISE EXCEPTION 'No population slot available';
    END IF;

    -- Welcome the new animal into the shared planet.

    INSERT INTO public.planet_residents (
        contribution_id,
        name,
        angle,
        population_slot
    )
    VALUES (
        v_contribution_id,
        v_animal,
        p_angle,
        v_slot
    )
    RETURNING id
    INTO v_resident_id;

    SELECT COUNT(*)
    INTO v_population
    FROM public.planet_residents;

    RETURN jsonb_build_object(
        'success', true,
        'resident_id', v_resident_id,
        'animal_name', v_animal,
        'population', v_population,
        'maximum_population', 20,
        'replaced_resident_id', v_removed_id,
        'replaced_animal_name', v_removed_name
    );
END;
$function$;


-- Recognize returning contributors.

CREATE OR REPLACE FUNCTION public.get_contribution_status()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_visitor UUID;
    v_animal TEXT;
    v_contributed_at TIMESTAMPTZ;
BEGIN
    v_visitor := auth.uid();

    IF v_visitor IS NULL THEN
        RETURN jsonb_build_object(
            'has_contributed', false,
            'authenticated', false
        );
    END IF;

    SELECT animal_name, contributed_at
    INTO v_animal, v_contributed_at
    FROM public.visitor_contributions
    WHERE visitor_id = v_visitor;

    RETURN jsonb_build_object(
        'authenticated', true,
        'has_contributed', FOUND,
        'animal_name', v_animal,
        'contributed_at', v_contributed_at
    );
END;
$function$;


-- Expose aggregate statistics without revealing visitor identities.

CREATE OR REPLACE FUNCTION public.get_planet_statistics()
RETURNS JSONB
LANGUAGE sql
SECURITY DEFINER
SET search_path = ''
AS $function$
    SELECT jsonb_build_object(
        'population', (
            SELECT COUNT(*)
            FROM public.planet_residents
        ),
        'maximum_population', 20,
        'total_contributions', (
            SELECT COUNT(*)
            FROM public.visitor_contributions
        ),
        'unique_species', (
            SELECT COUNT(DISTINCT name)
            FROM public.planet_residents
        ),
        'latest_arrival', (
            SELECT name
            FROM public.planet_residents
            ORDER BY contribution_id DESC
            LIMIT 1
        )
    );
$function$;


-- Restrict execution until the security migrations are applied.

REVOKE ALL ON FUNCTION
    public.contribute_animal(TEXT, DOUBLE PRECISION),
    public.get_contribution_status(),
    public.get_planet_statistics()
FROM PUBLIC, anon, authenticated;

COMMIT;
