SELECT
    p.trackcode
FROM package p
WHERE NOT EXISTS (
    SELECT 1
    FROM attempt a
    JOIN event e ON e.att_id = a.att_id
    WHERE a.pkg_id = p.pkg_id
      AND e.status <> 'created'
);
