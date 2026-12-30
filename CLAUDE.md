# Incremental Fitness

A workout-powered leveling game: one static page (`index.html`) served by GitHub Pages at
https://captaininsanity.github.io/incremental-fitness, with Firebase (Firestore + anonymous auth,
free Spark plan) for the shared leaderboard, exercises and challenges.

## How progress works

- **Week** (Sunday to Saturday): the race. 100 XP = 1 lap. Results per week are worked out from
  players' logged sessions (`seasonRecord` / `weekResults`), never stored separately.
- **Season** (8 weeks, anchored at Sunday 2026-12-06 via `SEASON_ANCHOR`): the season level system
  (100 XP base, +5% per level, zany titles, tiers every 5 levels). Resets each season. Champion =
  most completed weekly wins, ties broken by season XP.
- **Lifetime**: prestige from all XP ever (1,000 XP base, +8% per rank), formal titles
  (`P_TITLES`) and the same Bronze..Mythic leagues as seasons (`TIERS`, every 5 ranks). Never resets.
- Pages: Log workout (with workout history), Race, Season, Lifetime (each with its own
  leaderboard table: rank, player with league badge + title underneath, stat columns),
  Challenges, Integrations, Setup, Guide.
- Units (`UNIT_XP`): reps, minutes and seconds are 1 XP each, steps 0.01 XP (100 steps = 1 XP), times
  the player's 1-10 difficulty. `firestore.rules` lists the allowed units.
- XP sources: logged workouts, friend-challenge 1.5x bonus, daily challenge streak multiplier
  (1.1x + 0.1x per consecutive day, or +0.2x / +0.3x catch-up when behind the highest other player
  by >0 / >=1.0x, locked in per day as `days[date].step`; same-day logging only; each paid reroll takes 0.1x off that
  day's multiplier, floor 1.0x; exercises in `S.daily.skip` are never picked and skipping today's
  exercise rerolls for free).

## Rules for changes

- **Keep the Guide tab current.** Whenever a feature is added or changed, update the matching step
  or FAQ entry on the Guide page (`#page-guide` in `index.html`), or add a new step if it's a new
  area. Numbers in the guide (XP rates, lap size, bonuses, tiers) must match the code.
- **No passive gains.** XP only ever comes from logged workouts (and bonuses tied to them).
- **Firestore rules** live in `firestore.rules`. Pushing a change to that file deploys it
  automatically through `.github/workflows/deploy-firestore-rules.yml` (firebase-admin, using the
  `FIREBASE_SERVICE_ACCOUNT` repo secret). Any new collection or field needs a rules change.
- Players are keyed by a permanent player id in their save (`S.pid` + `S.secret`), not by the
  Firebase sign-in, so reloads and new devices keep one leaderboard entry.
- Level-up screens go through a queue (`queueCeleb`), so several at once show one after another.
- Players without a name are hidden from the leaderboard, race and challenge list.
- Test locally in headless Chromium with the Firebase SDK stubbed (route
  `https://www.gstatic.com/firebasejs/**` to small fake app/auth/firestore modules).
