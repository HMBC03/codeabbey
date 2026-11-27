SELECT
    UPPER(
        first_name ||
        CASE
            WHEN middle_names IS NULL THEN ''
            WHEN middle_names = '' THEN ''
            ELSE '_' || SUBSTR(middle_names, 1, 1)
        END ||
        '_' || last_name
    )
FROM users
WHERE (suffix IS NULL OR suffix = '')
  AND (
        middle_names IS NULL
        OR middle_names = ''
        OR INSTR(middle_names, ' ') = 0
      );
