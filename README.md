# Bay13

A ball-by-ball cricket scoring app for Chrome on Android.

- Big-button scoring pad on a single portrait screen, with haptic feedback
- Arrows on the Target line that look back and forward through the overs of the match, without changing them
- Installs from Chrome and runs without a connection
- LH or RH after each batter's name, set with a tap and kept with the player on the team list
- An ID box for each batter, up to 12 characters such as "blue shoes", to tell batters apart. It belongs to that match only, stays on the phone and is left out of match files
- Team lists, corrections, limited and unlimited overs, one or two innings a side
- One CSV export per match, which the app can import again, or add to a match already on the phone as a catch-up
- Match files kept in a folder you choose, or in Downloads
- A prompt to copy into an AI chat, which finds the live score and writes a catch-up file
- Designated batter and designated fielder (Big Bash), noted at any time from the Menu
- Photos by email: an optional email address for each player, a photo taken from the camera button on the scoring screen, and the photo sent to the player you pick with the score and that player's figures written on it. With one-tap Gmail set up, tapping the player sends it in the background. Addresses stay on the phone and are left out of match files

Open the app: https://adamjohntaylor.github.io/Bay13/

Matches and team lists are stored on the phone, not in this repository.

## Versions

From 2.0.0 the version has three numbers: major change, new feature, correction. Versions 1 to 60 used a single number.

For a release, change `APP_VERSION` in `index.html` and `VERSION` in `sw.js` together, and push the same commit to `main` and `gh-pages`. Leave the comment above `APP_VERSION` in place: phones still on Version 60 or earlier look for a whole number there when they check for an update.

## Catch-up files

A catch-up file is plain text that starts with `bay13_catch_up,1` and ends with `end`. The prompt in the app (Menu, Copy a catch-up prompt) describes every row. `readCatchUp` in `index.html` checks one and lists anything wrong by line.
