# Longer provider exit grace after a completed turn

Status: Accepted

Amends the shutdown timing in ADR 0064 (split daemon/provider cgroups) for completion shutdowns only.

## Context

ADR 0064 shuts a provider down by closing stdin, sending `SIGTERM` to the process group after 250
milliseconds, and escalating to `SIGKILL` after a further one second. Every provider uses this
sequence, for completion and for cancellation alike.

Codex app-server 0.173.0 changed its exit behaviour. After a turn completes, it takes about two
seconds to exit once stdin closes, and `SIGTERM` does not shorten that. Version 0.172.0 exited within
about 70 milliseconds. Every Codex Routine Firing from 2026-12-03 onwards was therefore killed after
it had already finished its work, recorded `process_exit_signal_SIGKILL`, and was marked failed,
even though its outcome claim was valid (for example music-timeline#522 was opened by such a
"failed" firing).

## Decision

- **Completion shutdowns wait longer.** When shutdown was requested because the provider finished
  (or reported a terminal protocol event), the wait after `SIGTERM` is five seconds instead of one.
  A provider that exits inside that window keeps its own exit result, exactly as before.
- **Cancellation keeps the one-second grace.** Cancellation, the watchdog and daemon stop still
  escalate after 250 milliseconds plus one second, so they do not slow down.
- **A forced kill after a completed turn is not a provider failure.** If a completion shutdown
  still has to escalate to `SIGKILL`, the `process_exit` event keeps the true signal and adds
  `forcedByShutdown: true`. Provider completion classifies that exit as a clean exit only when the
  same attempt also emitted `turn_completed`. Any other `SIGKILL`, such as one from the OOM killer
  or an operator, remains a failure, even after a completed turn. A cancelled exit stays cancelled.

## Consequences

- A provider that hangs after finishing its turn now delays cleanup by up to about four extra
  seconds. A completed Run has no reason to hurry, so this is acceptable.
- The next upstream change to exit timing no longer turns finished work into failures. For Issue
  Runs, workspace verification still runs after the clean exit, so a Run still has to show its work.
