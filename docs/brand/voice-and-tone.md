# Voice & Tone

Nocturne's product copy sounds like a competent machine talking to a competent
operator. Terse, technical, a little cold. Think heads-up display and terminal
output, not a friendly consumer app.

## Principles

- **Terse.** Short lines. Fragments are fine in labels and status text. Cut filler.
- **Technical, precise.** Say the real thing. "Sync failed: timeout after 30s" beats
  "Oops, something went wrong."
- **Lowercase machine, uppercase label.** Running prose is sentence case. System
  labels, badges and section tags are UPPERCASE MONO.
- **No cheerfulness.** No exclamation marks, no emoji in the UI, no "Great job!".
  Confidence, not enthusiasm.
- **Present tense, active.** "Reads your sessions." Not "Your sessions will be read."

## Capitalization

| Context | Style | Example |
| --- | --- | --- |
| Headings | Title or UPPERCASE display | `SYSTEM CORE` |
| Labels / badges | UPPERCASE MONO | `ONLINE`, `WARN`, `§01` |
| Buttons | UPPERCASE MONO | `JACK IN`, `DELETE` |
| Body / help text | sentence case | `Nothing leaves the machine.` |
| Status pills | lowercase or UPPERCASE, consistent per set | `running`, `failed` |

## Status & error copy

- Lead with state, then detail: `ERROR: index rebuild failed` then the cause.
- Prefer the `[TAG]` prefix pattern (`[INFO]`, `[WARN]`, `[ERROR]`, `[OK]`) that the
  Alert component uses.
- Quote real values (paths, counts, durations) instead of paraphrasing them.

## Punctuation

- No em-dashes or en-dashes. Use a comma, a period, parentheses, or a colon.
- Colons introduce values and lists. Slashes separate terse options (`on / off`).

## Examples

| Instead of | Write |
| --- | --- |
| "Welcome back! 🎉" | `SESSION RESTORED` |
| "Something went wrong, please try again." | `ERROR: request timed out (30s). Retry.` |
| "Your changes have been saved successfully." | `SAVED` |
| "Are you sure you want to delete this?" | `DELETE task t-4821? This cannot be undone.` |
