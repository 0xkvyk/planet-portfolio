BEGIN;

-- Assign arrival coordinates using the existing wildlife habitats.

CREATE OR REPLACE FUNCTION public.resolve_animal_spawn(
    p_animal TEXT,
    p_requested_angle DOUBLE PRECISION
)
RETURNS DOUBLE PRECISION
LANGUAGE plpgsql
STABLE
SET search_path = ''
AS $function$
DECLARE
    v_habitat TEXT;
BEGIN
    SELECT habitat
    INTO v_habitat
    FROM public.animal_catalogue
    WHERE name = p_animal;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Unsupported animal type';
    END IF;

    -- Bees and butterflies inhabit the city garden.

    IF p_animal IN ('bee', 'butterfly') THEN
        RETURN 57;
    END IF;

    CASE v_habitat

        WHEN 'city' THEN
            RETURN 38;

        WHEN 'alps' THEN
            RETURN 145;

        WHEN 'desert' THEN
            RETURN 313;

        WHEN 'water' THEN
            RETURN 219;

        WHEN 'shore' THEN
            RETURN 180;

        WHEN 'sky' THEN

            -- Flying creatures may arrive anywhere on the planet.

            IF p_requested_angle IS NULL
               OR NOT (
                   p_requested_angle >= 0
                   AND p_requested_angle < 360
               )
            THEN
                RAISE EXCEPTION 'Invalid sky arrival angle';
            END IF;

            RETURN p_requested_angle;

        ELSE
            RAISE EXCEPTION 'Unsupported animal habitat';

    END CASE;
END;
$function$;


-- Enforce habitat placement before resident records are saved.

CREATE OR REPLACE FUNCTION public.enforce_resident_habitat()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
    NEW.angle := public.resolve_animal_spawn(
        NEW.name,
        NEW.angle
    );

    RETURN NEW;
END;
$function$;


-- Apply habitat enforcement to resident insertions and updates.

CREATE TRIGGER enforce_resident_habitat
BEFORE INSERT OR UPDATE OF name, angle
ON public.planet_residents
FOR EACH ROW
EXECUTE FUNCTION public.enforce_resident_habitat();


-- Restrict access to internal database functions.

REVOKE ALL ON FUNCTION
    public.resolve_animal_spawn(TEXT, DOUBLE PRECISION),
    public.enforce_resident_habitat()
FROM PUBLIC, anon, authenticated;


-- Enable contributions only after habitat enforcement is ready.

GRANT EXECUTE ON FUNCTION
    public.contribute_animal(TEXT, DOUBLE PRECISION)
TO authenticated;

COMMIT;
