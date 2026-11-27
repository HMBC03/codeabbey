SELECT
    country,
    COUNT(*) AS users,
    SUM(solved) AS total_solved
FROM Users
WHERE solved > 0
GROUP BY country
ORDER BY SUM(solved) DESC, COUNT(*) DESC, LOWER(country) ASC;
