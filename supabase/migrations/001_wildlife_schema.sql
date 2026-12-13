BEGIN;

-- Supported animal catalogue.

CREATE TABLE public.animal_catalogue (
    name TEXT PRIMARY KEY,
    habitat TEXT NOT NULL CHECK (
        habitat IN (
            'city',
            'alps',
            'desert',
            'water',
            'shore',
            'sky'
        )
    )
);

INSERT INTO public.animal_catalogue (name, habitat)
VALUES
    ('cat', 'city'),
    ('dog', 'city'),
    ('rabbit', 'city'),
    ('guinea pig', 'city'),
    ('fox', 'alps'),
    ('panda', 'alps'),
    ('tiger', 'alps'),
    ('leopard', 'alps'),
    ('alpine ibex', 'alps'),
    ('snow leopard', 'alps'),
    ('camel', 'desert'),
    ('kangaroo', 'desert'),
    ('fennec fox', 'desert'),
    ('armadillo', 'desert'),
    ('blue whale', 'water'),
    ('orca', 'water'),
    ('octopus', 'water'),
    ('clownfish', 'water'),
    ('sea turtle', 'shore'),
    ('otter', 'shore'),
    ('penguin', 'shore'),
    ('walrus', 'shore'),
    ('butterfly', 'sky'),
    ('bee', 'sky'),
    ('dragon', 'sky'),
    ('pigeon', 'sky'),
    ('phoenix', 'sky');

-- Permanent contribution history.

CREATE TABLE public.visitor_contributions (
    visitor_id UUID PRIMARY KEY,
    contribution_id BIGINT
        GENERATED ALWAYS AS IDENTITY UNIQUE,
    animal_name TEXT NOT NULL
        REFERENCES public.animal_catalogue(name),
    contributed_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW()
);

-- Shared population with a maximum of 20 active animals.

CREATE TABLE public.planet_residents (
    id BIGINT GENERATED ALWAYS AS IDENTITY
        PRIMARY KEY,
    contribution_id BIGINT NOT NULL UNIQUE
        REFERENCES public.visitor_contributions(contribution_id),
    name TEXT NOT NULL
        REFERENCES public.animal_catalogue(name),
    angle DOUBLE PRECISION NOT NULL CHECK (
        angle >= 0 AND angle < 360
    ),
    born TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    population_slot SMALLINT NOT NULL UNIQUE CHECK (
        population_slot BETWEEN 1 AND 20
    )
);

CREATE INDEX planet_residents_fifo_idx
ON public.planet_residents (born, id);

-- Enable Row Level Security.

ALTER TABLE public.animal_catalogue
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.planet_residents
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.visitor_contributions
ENABLE ROW LEVEL SECURITY;

-- Restrict direct visitor access.

REVOKE ALL ON TABLE
    public.animal_catalogue,
    public.planet_residents,
    public.visitor_contributions
FROM PUBLIC, anon, authenticated;

COMMIT;
