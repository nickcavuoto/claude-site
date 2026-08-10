<!-- TASKPLANNER:START -->
# TaskPlanner workflow

- Tasks are tracked in `.tasks/` using the state files configured in `.tasks/config.json`.
- Select the highest-priority task from Next, then Backlog, unless the user chooses one.
- Move a selected task to In Progress before implementation.
- When `aiPlanRequired` is enabled, add a concise `### Plan` before coding.
- Implement and verify the task, condense its plan to a done-summary, move it to Done, and add a short entry to `.tasks/WORK_LOG.md` when present.
- Preserve task IDs and unrelated task content.
<!-- TASKPLANNER:END -->
