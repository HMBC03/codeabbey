UPDATE pets
SET name = (
    SELECT owners.name || '''s ' || pets.name
    FROM owners
    WHERE owners.id = pets.owner
)
WHERE EXISTS (
    SELECT 1
    FROM owners
    WHERE owners.id = pets.owner
);
