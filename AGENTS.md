# Agent instructions for Hong Kong Drive

## Start here

1. Read [current work](docs/STATUS.md) for the last verified build, open questions and next action. Follow the current request if priorities have changed.
2. Read the relevant [design decisions](docs/DECISIONS.md) before changing behavior. Use the [developer guide](docs/DEVELOPMENT.md) for setup, data, tests and capture commands.
3. Check `git status --short` and `git log -5 --oneline`. Compare the current source with the recorded checkpoint. Treat release numbers, counts and warnings as dated evidence. Verify any assumption affected by later commits.

## While working

- Reproduce a defect at the recorded location before editing. Look for the same failure elsewhere. Preserve through lanes, level selection and physical clearance on both sides of a change.
- Run the relevant checks from the developer guide. For visual work, compare actual game renders with matched camera positions. Identify what was sampled, driven, simulated or tested on hardware. A baseline pass can still include known defects.
- Keep review tools and reusable fixtures in Git. Keep generated builds, bulk captures, private conversations, account details, private links and credentials out of this public repository. Respect the [reference photo policy](references/roads/README.md).

## Documentation changes

- Check relative links and heading anchors when moving content. Verify playable links with the actual launch resolver and route planner. Keep the measurement method for distances in the developer guide or status page.
- Use gameplay captures for the player README. Keep only the selected image and its reproduction instructions in Git.
- GitHub and the hosted game have separate histories. Check both revisions before syncing. A documentation-only edit does not need a game deployment.

## Before handing off

For work that changes project state, update [STATUS.md](docs/STATUS.md) alongside the change, including when work stops partway. Replace stale status instead of appending a session diary. Include these details.

- What changed and what still needs work, with a reproducible first step.
- What was actually checked, the outcome, coverage gaps and any remaining warnings.
- The relevant commit or base revision and the last verified live version. Distinguish local, pushed and deployed work. Record a release only after verification.

When a decision changes, update [DECISIONS.md](docs/DECISIONS.md) with the reason, the failure it prevents and a way to check it. Keep [README.md](README.md) focused on the game, playable routes, controls and credits. Put setup, test commands, diagnostics and capture recipes in [DEVELOPMENT.md](docs/DEVELOPMENT.md). Keep agent instructions here. Keep historical detail in Git. If no project facts changed, skip the documentation edits.
