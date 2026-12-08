# Incremental Fitness

A leveling game powered only by real workouts. There is no passive progress: the only way to earn XP is to work out.

- **Setup**: define exercises together (e.g. "Neighborhood walk: 30 minutes = 50 XP", "Push-ups: 10 reps = 10 XP"). XP scales with the amount.
- **Log workout**: search for what you did, adjust the reps or minutes, add it to today's workout, then finish the workout to bank the XP.
- **Progress**: your level and XP bar, a barbell that loads a plate per workout in the last 7 days, the leaderboard, and your workout history.

Files:
- `index.html`: the whole game (served by GitHub Pages)
- `firestore.rules`: security rules for Firebase (paste into Firestore → Rules)

Progress saves in each player's browser; the leaderboard and the shared exercise list live in Firebase (free Spark plan).
