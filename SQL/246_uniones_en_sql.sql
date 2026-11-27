SELECT
    Users.username,
    Tasks.title
FROM Tasks
JOIN TagsToTasks ON Tasks.id = TagsToTasks.taskid
JOIN Tags ON TagsToTasks.tagid = Tags.id
JOIN Submissions ON Tasks.id = Submissions.taskid
JOIN Users ON Submissions.userid = Users.id
WHERE Tags.tag = 'c-1'
  AND Submissions.solved = 1
  AND (Users.username = 'poe' OR Users.username LIKE '%poe');
