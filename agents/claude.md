# Claude Code workflow

Before ORISON work, explicitly run `orison-sync status` and `orison-sync context --task <task-id>`.

After verified work, prepare a JSON handoff and run `orison-sync handoff --input <file>`. Publish only when the task permits external Git writes. Treat the returned remote commit and event hash—not prose—as publication evidence.

No Claude hook is installed. A future `SessionStart` hook requires separate approval.

