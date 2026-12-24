/**
 * Public-facing changelog. Shown to users via ChangelogPopover when they
 * click the version label in the footer.
 *
 * Conventions:
 * - Newest entry first (top of the array).
 * - `version` matches src/version.ts APP_VERSION exactly.
 * - `date` in ISO YYYY-MM-DD; the popover formats it for display.
 * - `changes` grouped by kind so the UI can render headings.
 * - Add a new entry every time we ship something users would notice. Bug
 *   fixes that users would not perceive don't need to be listed.
 * - Text additions to THIS FILE require explicit user confirmation
 *   before being written. The infrastructure is owned by the engineer;
 *   the wording is owned by the user.
 */

export type ChangeKind = 'added' | 'changed' | 'fixed';

export interface ChangelogChange {
  kind: ChangeKind;
  text: string;
}

export interface ChangelogEntry {
  version: string;
  date: string; // ISO YYYY-MM-DD
  highlight?: string; // optional one-line headline
  /** Website only: hidden in the Android app (e.g. the Godot switch; the app is still React). */
  webOnly?: boolean;
  changes: ChangelogChange[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: 'Beta 0.6.2.0',
    date: '2026-12-24',
    changes: [
      {
        kind: 'changed',
        text: 'New sounds: real recorded dot taps, line chimes and win/loss sounds, plus new sounds for wrong taps, unlocks and a low clock. Christmas gets a real crackling fire and a music box.',
      },
    ],
  },
  {
    version: 'Beta 0.6.1.0',
    date: '2026-12-12',
    changes: [
      {
        kind: 'added',
        text: 'New languages: Hungarian (Magyar) and Croatian (Hrvatski).',
      },
    ],
  },
  {
    version: 'Beta 0.6.0.0',
    date: '2026-11-21',
    webOnly: true,
    changes: [
      {
        kind: 'changed',
        text: 'New game engine, completely revamped visuals and gameplay feel',
      },
    ],
  },
  {
    version: 'Beta 0.5.1.1',
    date: '2026-11-21',
    changes: [
      {
        kind: 'changed',
        text: 'Clearer message when you tap a dot with nothing left to take.',
      },
    ],
  },
  {
    version: 'Beta 0.5.1.0',
    date: '2026-11-18',
    changes: [
      {
        kind: 'added',
        text: 'Christmas theme now has its own sounds: bauble clinks, sleigh bells, a Jingle Bells win and a crackling campfire.',
      },
    ],
  },
  {
    version: 'Beta 0.5.0.0',
    date: '2026-11-17',
    highlight: 'DotDuel is now in Beta!',
    changes: [
      {
        kind: 'changed',
        text: 'Thank you to everyone who played the Alpha. A few more improvements and DotDuel comes to Google Play for everyone.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.28.0',
    date: '2026-11-17',
    changes: [
      {
        kind: 'added',
        text: 'Christmas theme (until 15 January): red and gold baubles on a Christmas tree, tinsel lines and snowfall when you win.',
      },
      {
        kind: 'changed',
        text: 'Unclaimed lines are now outlined with a soft glow instead of dashes.',
      },
      { kind: 'fixed', text: 'Sharing your result is much faster.' },
      { kind: 'fixed', text: 'Share buttons no longer change size when you tap them.' },
    ],
  },
  {
    version: 'Alpha 0.4.27.2',
    date: '2026-11-17',
    changes: [
      {
        kind: 'fixed',
        text: "Share DotDuel now opens your phone's share menu in the Android app.",
      },
      {
        kind: 'fixed',
        text: "The app no longer flashes an old match screen or a white screen when it starts.",
      },
      {
        kind: 'fixed',
        text: "If Download my data fails, you now see a message instead of nothing happening.",
      },
      {
        kind: 'changed',
        text: "To stop spam, you can have at most 10 unanswered friend requests and send at most 10 game invites in 5 minutes.",
      },
    ],
  },
  {
    version: 'Alpha 0.4.27.1',
    date: '2026-11-15',
    changes: [
      {
        kind: 'added',
        text: 'The Android app now tells you when a new version is available on Google Play.',
      },
      {
        kind: 'fixed',
        text: 'Download my data now works in the Android app.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.27.0',
    date: '2026-11-14',
    changes: [
      {
        kind: 'added',
        text: 'New Quick ranked game button on the home screen: one tap starts a 3-minute ranked search.',
      },
      {
        kind: 'changed',
        text: 'Locked shapes and levels now tell you how to unlock them.',
      },
      {
        kind: 'changed',
        text: 'The game loads faster.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.26.4',
    date: '2026-11-09',
    changes: [
      {
        kind: 'fixed',
        text: 'The page no longer reloads by itself after an update, and reloading during an online game no longer locks you out with "playing on another device" — you go straight back into your match.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.26.3',
    date: '2026-11-06',
    changes: [
      {
        kind: 'changed',
        text: 'No ads for now.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.26.2',
    date: '2026-11-03',
    changes: [
      {
        kind: 'changed',
        text: 'Popup titles are now centred.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.26.1',
    date: '2026-11-02',
    changes: [
      {
        kind: 'fixed',
        text: 'Held sideways, all bot levels fit on the screen.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.26.0',
    date: '2026-11-02',
    changes: [
      {
        kind: 'added',
        text: 'Turn your phone sideways: every screen fits, and in a game the board takes the middle of the screen with a player on each side.',
      },
      {
        kind: 'added',
        text: 'Text stays readable when you make it bigger in your phone or browser settings, up to 200%.',
      },
      {
        kind: 'changed',
        text: 'Rankings load faster, and you can pinch to zoom.',
      },
      {
        kind: 'changed',
        text: 'In the app, ads sit in their own marked strip and never cover the menu.',
      },
      {
        kind: 'changed',
        text: 'Button labels shrink to fit instead of being cut off.',
      },
      {
        kind: 'changed',
        text: 'Both player cards are the same size, and the dashes on unclaimed lines are bolder.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.25.0',
    date: '2026-10-27',
    changes: [
      {
        kind: 'fixed',
        text: 'Ranked games now end as soon as a clock runs out, including against bots.',
      },
      {
        kind: 'added',
        text: 'Choose your language on the welcome screen.',
      },
      {
        kind: 'fixed',
        text: 'Settings open during online games.',
      },
      {
        kind: 'fixed',
        text: 'After a game, "Add as friend" shows your opponent\'s name.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.24.0',
    date: '2026-10-26',
    changes: [
      {
        kind: 'changed',
        text: "Result cards are in the painted Forest & Pearl style and in your language, with points next to the score.",
      },
      {
        kind: 'changed',
        text: "Claimed lines are solid again, so you can see who took which line.",
      },
      {
        kind: 'changed',
        text: "Achievement badges have painted medal frames and pictures in Forest & Pearl.",
      },
      {
        kind: 'fixed',
        text: "Rankings fit phone screens without scrolling sideways.",
      },
      {
        kind: 'added',
        text: "First-time players get a welcome card that explains the game in four short steps.",
      },
      {
        kind: 'fixed',
        text: "No more flash of text while the game loads.",
      },
    ],
  },
  {
    version: 'Alpha 0.4.23.0',
    date: '2026-10-20',
    changes: [
      {
        kind: 'changed',
        text: 'Unclaimed lines show as one dashed line against Beginner, Easy and Medium bots; against Hard and Impossible you have to spot them yourself. The on/off switch is gone.',
      },
      {
        kind: 'changed',
        text: 'Older lines fade so the newest stand out.',
      },
      {
        kind: 'added',
        text: 'After 3 losses in a row against the same bot, you get a tip and an option to play one level lower.',
      },
      {
        kind: 'changed',
        text: 'The first lesson step shows which dots are yours.',
      },
      {
        kind: 'changed',
        text: 'No ads in your first 3 games.',
      },
      {
        kind: 'fixed',
        text: 'No more empty ad box.',
      },
      {
        kind: 'changed',
        text: 'The Coach has its own look, and the lesson is easier to read (bigger "+N" label and final score, the hand no longer covers the dot).',
      },
      {
        kind: 'changed',
        text: 'No Resign button in your very first game.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.22.1',
    date: '2026-10-19',
    changes: [
      {
        kind: 'fixed',
        text: 'Matchmaking screens use the painted card frame, and the main button lost its grey box.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.22.0',
    date: '2026-10-19',
    changes: [
      {
        kind: 'fixed',
        text: 'The lesson now guides you through the last moves, when only unclaimed lines are left to take.',
      },
      {
        kind: 'fixed',
        text: 'Taps that land between dots now count, including when you claim a line.',
      },
      {
        kind: 'changed',
        text: 'Easy and Medium bots are a little gentler again, so new players don’t get stuck.',
      },
      {
        kind: 'changed',
        text: 'Lines nobody has scored yet now have one name everywhere: unclaimed lines.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.21.0',
    date: '2026-10-19',
    changes: [
      {
        kind: 'changed',
        text: 'The Impossible bot now thinks one move further ahead and is much harder to beat.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.20.0',
    date: '2026-10-19',
    changes: [
      {
        kind: 'changed',
        text: 'The first three bot levels play a bit smarter, so every game teaches you something.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.19.0',
    date: '2026-10-19',
    changes: [
      {
        kind: 'added',
        text: 'New players learn by playing — a short first game with a Coach, playable any time from the home screen.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.18.0',
    date: '2026-10-19',
    changes: [
      {
        kind: 'changed',
        text: "'How to play' and 'Rules' are now one window with two tabs.",
      },
      {
        kind: 'added',
        text: 'A Guide with strategy tips, also inside the Android app and offline.',
      },
      {
        kind: 'fixed',
        text: 'Screen titles now sit centred on their banner on every phone.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.17.0',
    date: '2026-10-18',
    changes: [
      {
        kind: 'added',
        text: 'A full guide, strategy tips and FAQ on the website, linked from the Rules screen.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.16.0',
    date: '2026-10-18',
    changes: [
      {
        kind: 'fixed',
        text: 'Your game continues after reloading or reopening the app.',
      },
      {
        kind: 'fixed',
        text: 'End of Square and Rectangle games: a hint shows when only line claims are left, and tapping an empty spot tells you so.',
      },
      {
        kind: 'fixed',
        text: '“Sign in to play” buttons now open sign-in.',
      },
      {
        kind: 'fixed',
        text: 'Theme picker no longer opens twice.',
      },
      {
        kind: 'changed',
        text: 'New players choose their own public name. Lithuanian letters are allowed.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.15.0',
    date: '2026-10-17',
    highlight: 'Polish before testing',
    changes: [
      {
        kind: 'changed',
        text: 'Buttons, pop-ups and screen titles have the same carved-wood look as the menu.',
      },
      {
        kind: 'fixed',
        text: 'The results screen scrolls on small phones, so Share is always reachable.',
      },
      {
        kind: 'fixed',
        text: 'Resigning asks first, and so does leaving a two-player game midway.',
      },
      {
        kind: 'fixed',
        text: 'In ranked games where the bot moves first, older app versions no longer abort the match.',
      },
      {
        kind: 'added',
        text: 'You can unblock players again in Friends → All.',
      },
      {
        kind: 'changed',
        text: 'More of the game is translated, including default player names.',
      },
      {
        kind: 'changed',
        text: 'The app downloads far less; the artwork is about 8× smaller.',
      },
      {
        kind: 'changed',
        text: 'Achievement pop-ups are paused for now; achievements still unlock.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.14.0',
    date: '2026-10-17',
    highlight: 'A fresh look for the menu',
    changes: [
      {
        kind: 'changed',
        text: 'The home menu has a new carved-wood look: one sign with your greeting, wooden buttons, and everything fits on one screen.',
      },
      {
        kind: 'changed',
        text: 'Language and theme pickers moved to the bottom bar.',
      },
      {
        kind: 'changed',
        text: 'On phones, the score is now one bar above the board, with both full names, ratings and a big score in the middle.',
      },
      {
        kind: 'fixed',
        text: 'In ranked games against bots, who moves first is now a coin flip, so you no longer always start.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.13.0',
    date: '2026-10-11',
    highlight: 'Daily results calendar',
    changes: [
      {
        kind: 'added',
        text: 'The daily-puzzle leaderboard is now a calendar. See each day’s winner at a glance, and tap any day to see everyone who played it, from top to bottom.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.12.4',
    date: '2026-08-04',
    highlight: 'Fixed a multiplayer move sometimes vanishing after you placed it',
    changes: [
      {
        kind: 'fixed',
        text: "In online matches, placing a dot could occasionally disappear right after you placed it, forcing you to place it again — caused by a network hiccup silently discarding the move. It now retries automatically, and if it still fails you'll see a clear message instead of the dot just vanishing.",
      },
    ],
  },
  {
    version: 'Alpha 0.4.12.3',
    date: '2026-08-01',
    highlight: 'Player cards actually line up now',
    changes: [
      {
        kind: 'fixed',
        text: 'On phones, the two player cards could end up looking nothing alike — one card’s avatar and score in different spots than the other’s. Avatar, name, and score now sit in the exact same place on both cards, always.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.12.2',
    date: '2026-08-01',
    highlight: 'More of the app speaks your language',
    changes: [
      {
        kind: 'fixed',
        text: 'The AI opponent’s name, the shared victory-card image/text, and a couple of connection-status screens were stuck in English regardless of your language setting — now translated.',
      },
      {
        kind: 'added',
        text: 'Every past patch note in this changelog (all the way back) is now available in Lithuanian, Spanish, Portuguese, Polish, and Czech, not just English.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.12.1',
    date: '2026-08-01',
    highlight: 'Fix',
    changes: [
      {
        kind: 'fixed',
        text: 'Fixed the board jumping/shrinking on phones when a score crossed from 2 to 3 digits.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.12.0',
    date: '2026-07-26',
    highlight: 'Polish pass',
    changes: [
      {
        kind: 'fixed',
        text: 'Moved the language picker to the top-left so it no longer overlaps the logo (theme button stays top-right).',
      },
      {
        kind: 'fixed',
        text: 'The two player cards on phones now mirror each other properly instead of looking lopsided.',
      },
      {
        kind: 'fixed',
        text: 'Hot-seat colour swatches and the “swap colours” setting now match your chosen theme instead of always showing cream/green.',
      },
      {
        kind: 'fixed',
        text: 'The back button/gesture now steps back through menus and screens one at a time instead of leaving the app — ranked games and daily puzzle attempts still ask for confirmation first.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.11.0',
    date: '2026-06-17',
    highlight: 'How to play',
    changes: [
      {
        kind: 'added',
        text: 'New “How to play” guide with little animated examples on a real board — watch a corner score 1, a line complete, several lines wait to be claimed, and how lines run in every direction on the Triangle (3 ways) and Square (4 ways). Open it from the footer, next to Rules; tap a board to pause, swipe or use the arrows to browse.',
      },
      {
        kind: 'changed',
        text: 'The colour theme is now chosen from Settings (it moved out of the footer to make room for “How to play”).',
      },
    ],
  },
  {
    version: 'Alpha 0.4.10.1',
    date: '2026-06-17',
    highlight: 'Fixes',
    changes: [
      {
        kind: 'fixed',
        text: 'Achievement-unlock pop-ups and the language menu are now solid and easy to read (they used to be see-through, so text behind showed through). The achievement pop-up is also bigger.',
      },
      {
        kind: 'fixed',
        text: 'Signing in on a new device no longer pops up every achievement you had already earned.',
      },
      {
        kind: 'fixed',
        text: 'The “Cornered” achievement (score a 1-point corner line) now unlocks — it wasn’t being tracked before.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.10.0',
    date: '2026-06-17',
    highlight: 'Fully translated',
    changes: [
      {
        kind: 'changed',
        text: 'The whole app is now translated, not just the menus. Your Profile, Friends and invites, the multiplayer lobby and match screens, the Game Over screen, Rankings and the daily-puzzle leaderboard, sharing, and all 97 Achievements (names and descriptions) now appear in English, Lithuanian, Spanish, Portuguese, Polish and Czech.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.9.0',
    date: '2026-06-16',
    highlight: 'Languages',
    changes: [
      {
        kind: 'added',
        text: 'DotDuel now speaks six languages: English, Lithuanian, Spanish, Portuguese, Polish and Czech. Pick yours from the language button in the top-right of the menu.',
      },
      {
        kind: 'added',
        text: 'The game now starts in your language automatically — from your browser settings on the web, and from your device language on the app.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.8.0',
    date: '2026-06-16',
    highlight: 'Achievements',
    changes: [
      {
        kind: 'added',
        text: 'Achievements! Earn up to 100 badges for playing — beating the Bots on each shape and level, win streaks, daily-puzzle runs, day streaks and big milestones. Find them under Rankings → Achievements; each badge lights up in your theme’s colours when unlocked, and you get a “🏆 Achievement unlocked” pop the moment you earn one.',
      },
      {
        kind: 'added',
        text: 'Pin a favourite badge to show beside your name while you play.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.7.0',
    date: '2026-06-15',
    highlight: 'New menu + Bots',
    changes: [
      {
        kind: 'changed',
        text: 'The main menu is reorganised into three clear sections — Single player, Multiplayer, and Rankings — each opening a tidy list with its own icons.',
      },
      {
        kind: 'changed',
        text: 'The computer opponents are now called “Bots” instead of “AI” throughout.',
      },
      {
        kind: 'changed',
        text: 'Choosing a board shape or a bot level now shows a matching icon — the board shape, and each bot’s own face for its difficulty.',
      },
      {
        kind: 'fixed',
        text: 'On Android the app now stays in portrait when you tilt your phone.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.6.2',
    date: '2026-06-13',
    changes: [
      {
        kind: 'changed',
        text: 'Reworked the shared result card: a bigger board, the result shown simply as Win / Loss / Draw, and the QR code now a game-coloured code in the middle of the board with a “Scan to play now!” label.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.6.0',
    date: '2026-06-12',
    changes: [
      {
        kind: 'added',
        text: 'Shared result cards now carry a scannable QR code — friends can point their camera (or long-press the picture) to jump straight into the game. Invite links use a private invite code instead of your account id.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.5.3',
    date: '2026-06-12',
    changes: [
      {
        kind: 'changed',
        text: 'Share card redesigned: the board now sits on its real 3D felt table like in the game, the text is centered, and the DotDuel.com address is much easier to read.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.5.2',
    date: '2026-06-12',
    changes: [
      {
        kind: 'fixed',
        text: 'Share card is now rendered at double resolution — no more visible pixels when the picture is opened full-screen in Messenger or WhatsApp.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.5.1',
    date: '2026-06-12',
    changes: [
      {
        kind: 'fixed',
        text: 'Share card: the board now looks like the real game (line thickness matched; dots no longer buried on busy boards) and the score no longer overlaps the "pts" label.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.5.0',
    date: '2026-06-12',
    highlight: 'Faster on phones',
    changes: [
      {
        kind: 'changed',
        text: 'Lighter graphics effects during play — the game runs noticeably smoother on budget phones, with no change to the look.',
      },
      {
        kind: 'added',
        text: 'Leaderboard now shows placeholder rows while loading and a retry button if your connection drops.',
      },
      {
        kind: 'changed',
        text: 'Privacy policy updated: backend provider corrected to Supabase, Android app and AdMob disclosures added.',
      },
      {
        kind: 'added',
        text: 'Android app: the back button now closes open popups instead of quitting the game.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.4.0',
    date: '2026-06-11',
    highlight: 'Share your result',
    changes: [
      {
        kind: 'added',
        text: 'New "Share result" button on the end-of-game screen — it builds a picture of your finished board with the score and shares it anywhere, along with a link your friends can use to play you.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.3.0',
    date: '2026-06-10',
    highlight: 'Cleaner board, bigger text',
    changes: [
      {
        kind: 'changed',
        text: 'Removed the in-game tip bubbles that popped up mid-match — they flashed by too fast to read and got in the way. The Rules screen and the "See unclaimed lines" view still teach the scoring.',
      },
      {
        kind: 'changed',
        text: 'Bumped every bit of small text up to a minimum readable size across the whole app for better legibility and accessibility.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.2.0',
    date: '2026-06-10',
    highlight: 'Daily puzzle reborn — one shared board, race the clock',
    changes: [
      {
        kind: 'added',
        text: "The daily puzzle is now the same board for everyone, every day: a random shape with a pre-played opening, then 3 minutes on the clock to rack up the highest score. Best of 3 attempts.",
      },
      {
        kind: 'changed',
        text: "Daily ranking is now by your score (not the margin vs the AI), and the leaderboard shows each day's winner for the last 30 days.",
      },
    ],
  },
  {
    version: 'Alpha 0.4.1.0',
    date: '2026-06-10',
    highlight: 'Color themes restyle the whole board',
    changes: [
      {
        kind: 'added',
        text: 'Color themes now restyle the entire board — the playing surface, pieces, win celebration, and buttons all match the scheme you pick, instead of a green board showing under every theme.',
      },
      {
        kind: 'changed',
        text: 'In online matches, who moves first is now a fair coin flip, and rematches alternate who starts — so over a series you each get the first move about half the time.',
      },
      {
        kind: 'changed',
        text: 'The computer opponent moves quicker, so games against the AI feel more responsive.',
      },
      {
        kind: 'changed',
        text: 'Menus, popovers, and the end-of-game screen open more smoothly with less lag.',
      },
      {
        kind: 'fixed',
        text: 'Locked shapes and difficulties now show a clear padlock instead of looking greyed-out or broken.',
      },
      {
        kind: 'fixed',
        text: 'The email and password sign-in fields are now clearly visible, and pieces read more clearly against the board in every theme.',
      },
    ],
  },
  {
    version: 'Alpha 0.4.0.0',
    date: '2026-06-09',
    highlight: 'Server upgrade + smoother multiplayer',
    changes: [
      {
        kind: 'changed',
        text: 'Moved multiplayer to a new, faster backend for more reliable matches.',
      },
      {
        kind: 'fixed',
        text: 'Multiplayer clocks are now smooth and fair — your clock no longer jumps or keeps running after you move.',
      },
      {
        kind: 'changed',
        text: 'Game invites stay on screen until your friend answers, and you can accept them right from the results screen.',
      },
      {
        kind: 'fixed',
        text: 'You’re now automatically findable by your username, so friends can add you without extra steps.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.7.0',
    date: '2026-06-06',
    highlight: 'Auto-updating app + menu scroll fix',
    changes: [
      {
        kind: 'added',
        text: 'The app now auto-updates — if you’ve added DotDuel to your home screen, it picks up new versions on its own instead of getting stuck on an old cached build.',
      },
      {
        kind: 'fixed',
        text: 'On phones the menu now scrolls properly so the Rankings card at the bottom is fully visible.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.6.1',
    date: '2026-06-06',
    highlight: 'Mobile board position',
    changes: [
      {
        kind: 'fixed',
        text: 'The mobile board now actually pulls up near the player cards (the previous attempt didn’t take effect).',
      },
    ],
  },
  {
    version: 'Alpha 0.3.6.0',
    date: '2026-06-06',
    highlight: 'Sign in to play',
    changes: [
      {
        kind: 'added',
        text: 'First load now opens with a “Sign in to play” screen — sign in for multiplayer + cloud-synced progress, or pick “play anonymous” to jump straight in.',
      },
      {
        kind: 'fixed',
        text: 'On phones the board now sits up near the player cards instead of leaving a big gap above it.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.5.0',
    date: '2026-06-06',
    highlight: 'Past puzzle winners + tidier rankings',
    changes: [
      {
        kind: 'added',
        text: 'Puzzle leaderboard now has a “Recent winners” tab — who won each of the last 30 days, with the date next to each name.',
      },
      {
        kind: 'changed',
        text: 'Global Elo rankings now lead with the rating: rank, Elo, then player name.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.4.0',
    date: '2026-06-06',
    highlight: 'Win celebrations scale with difficulty',
    changes: [
      {
        kind: 'changed',
        text: 'Your win celebration now grows with the challenge — a small flurry for a Beginner win, building level by level up to the full gold show for defeating Impossible.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.3.0',
    date: '2026-06-06',
    highlight: 'A cleaner, more polished board — beta-ready',
    changes: [
      {
        kind: 'changed',
        text: 'Redesigned the board frame: the felt now sits in an evenly-spaced, smooth rounded-corner bezel with a subtle recessed 3D look — and it frames every shape correctly, including the triangle’s sharp point (previously the outline looked uneven).',
      },
      {
        kind: 'fixed',
        text: 'Player cards in a game now sit fully on screen as rounded cards instead of bleeding off the edges.',
      },
      {
        kind: 'fixed',
        text: 'Fixed an in-game tip popup whose text could overflow the board.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.2.0',
    date: '2026-06-06',
    highlight: 'A more premium look · win celebrations',
    changes: [
      {
        kind: 'changed',
        text: 'Visual polish pass — buttons and the Vs-AI / shape / difficulty cards now have real tactile 3D depth (they lift on hover and press in on click), and primary buttons match each theme’s colour instead of always being green.',
      },
      {
        kind: 'added',
        text: 'Win celebrations! Finishing a game with a win sets off fireworks and confetti — with an over-the-top gold show for defeating the Impossible AI.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.1.0',
    date: '2026-06-06',
    highlight: 'Straight into the game · clearer home-screen how-to',
    changes: [
      {
        kind: 'changed',
        text: 'Removed the intro tutorial pop-up — the game now opens straight to the menu. The how-to-play is a single clear line right on the home screen, and the full rules are always one tap away via the ? button.',
      },
    ],
  },
  {
    version: 'Alpha 0.3.0.0',
    date: '2026-06-06',
    highlight: 'Ads support the free game · multiplayer no-show protection',
    changes: [
      {
        kind: 'added',
        text: 'Small ads now appear on the menu and free single-player screens (Vs-AI, Hot-seat, Daily) to keep DotDuel free to run. No ads during ranked multiplayer games. Consent is handled by a Google privacy prompt.',
      },
      {
        kind: 'added',
        text: 'Multiplayer no-show protection: if a player doesn’t make their first move within 10 seconds, the game aborts with no rating change for either side — so a disconnect or distraction at the start never costs you.',
      },
    ],
  },
  {
    version: 'Alpha 0.2.9.0',
    date: '2026-06-06',
    highlight: 'Visual revamp + readable on every theme',
    changes: [
      {
        kind: 'changed',
        text: 'Fresh look: new typography, a framed board that matches each shape (triangle, diamond, square), brighter pieces, and clearer scores.',
      },
      {
        kind: 'changed',
        text: 'Player panels scale down gracefully as the screen shrinks — on phones they collapse to a compact card with the avatar beside the name, giving the board more room.',
      },
      {
        kind: 'changed',
        text: 'Settings, Rules, and Privacy are tidied into clean cards that are easier to scan.',
      },
      {
        kind: 'fixed',
        text: 'Empty dots now read clearly on every theme instead of fading into the board — especially on the light themes.',
      },
      {
        kind: 'fixed',
        text: 'Buttons, the Game-Over screen, and popovers are no longer hard to read on the light themes (Monochrome Pro, Vintage Press) — text and backgrounds keep proper contrast everywhere now.',
      },
    ],
  },
  {
    version: 'Alpha 0.2.8.0',
    date: '2026-06-05',
    highlight: 'Full keyboard play',
    changes: [
      {
        kind: 'added',
        text: 'Full keyboard play: Tab to the board, arrow keys to move between dots, Enter or Space to place or claim a line.',
      },
      {
        kind: 'changed',
        text: 'Ranked matches now find you a bot opponent in about 15 seconds when no human is available, instead of up to a minute.',
      },
    ],
  },
  {
    version: 'Alpha 0.2.7.2',
    date: '2026-05-31',
    highlight: 'Fix: endgame flicker / black screen',
    changes: [
      {
        kind: 'fixed',
        text: "The mid-to-late game flicker (and occasional black screen) on busier boards is gone. Each completed line used to render with an additive blend effect for a brighter highlight; on Square and Rectangle this stacked dozens of GPU compositor layers, eventually overflowing mobile graphics memory. Lines now render with simple high-contrast colours instead — the bright \"ribbon\" look is preserved, the crash is not.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.7.1',
    date: '2026-05-31',
    highlight: 'Fix: no more flicker on Square/Rectangle',
    changes: [
      {
        kind: 'fixed',
        text: "The \"See unclaimed lines\" highlight now only appears on the Triangle board. On Square and Rectangle it occasionally caused the screen to flicker and go dark when many lines were unclaimed. The toggle is hidden on those shapes until the underlying visual bug is fixed.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.7.0',
    date: '2026-05-31',
    highlight: 'Daily puzzle: 3 tries + leaderboard',
    changes: [
      {
        kind: 'changed',
        text: "You now get 3 attempts at today's puzzle instead of 1. Your best margin is the one that counts — the streak still bumps after your first finish of the day.",
      },
      {
        kind: 'added',
        text: "New \"Puzzle leaderboard\" card on the menu. Today's top margins live, sorted from biggest to smallest. Ties broken by who finished first. Historical leaderboards (by day, month, name search) coming soon.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.6.0',
    date: '2026-05-31',
    highlight: "Today's puzzle",
    changes: [
      {
        kind: 'added',
        text: "New \"Today's puzzle\" card on the menu. One try per day vs the Hard AI on a rotating shape. Score is your margin (you minus AI), and each win adds a day to your Profile streak. Tomorrow's puzzle unlocks at midnight UTC.",
      },
      {
        kind: 'changed',
        text: "Sign-in required to play the daily puzzle and build a streak — the streak lives on your account so it works across devices.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.5.0',
    date: '2026-05-31',
    highlight: 'Daily streak plumbing',
    changes: [
      {
        kind: 'added',
        text: "New \"Daily streak\" section in your Profile, ready for the daily puzzle (coming next). Once the puzzle ships, completing it each day builds your streak across all your devices — stored on your account, not your browser, so it survives cache clears and device switches.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.4.0',
    date: '2026-05-31',
    highlight: 'Share + invite from the menu',
    changes: [
      {
        kind: 'added',
        text: "You can now share DotDuel right from the main menu. Signed-in players get \"Invite a friend\" — links carry your referral so they auto-friend you when they sign up. Anyone not signed in sees a \"Share DotDuel\" link below sign-in for a quick clean share of the game.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.3.0',
    date: '2026-05-31',
    highlight: 'Learning hints + claimable-lines toggle',
    changes: [
      {
        kind: 'added',
        text: "Contextual hints that appear once as you learn: first time you score, first time a single move closes two lines (biggest-only rule), first time a line is waiting to be claimed at the start of your turn, and near the end of the game.",
      },
      {
        kind: 'added',
        text: "New \"Show claimable lines\" eye-icon toggle next to the rules button in vs-AI Beginner/Easy/Medium/Hard. Defaults on for Beginner-Medium, off for Hard. Hidden in Impossible, hot-seat, and multiplayer — reading the board is part of the challenge.",
      },
      {
        kind: 'changed',
        text: "Internal settings storage was upgraded; you'll be asked to re-enter your name and will see the tutorial popover again on first load. Stats, unlocks, and account data are unaffected.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.2.0',
    date: '2026-05-31',
    highlight: 'Visible scoring',
    changes: [
      {
        kind: 'added',
        text: "Scoring is now visible: a floating +N pops from the dot that completes the line in your colour, your score badge pulses when it changes, and the \"lines to claim\" badge flashes when a new line goes pending.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.1.0',
    date: '2026-05-31',
    highlight: 'Behind-the-scenes telemetry',
    changes: [
      {
        kind: 'changed',
        text: "Internal: added anonymous funnel analytics for players who accepted the cookie banner — helps us see where the game frustrates new players so we can smooth them out. No personal data leaves the device.",
      },
    ],
  },
  {
    version: 'Alpha 0.2.0.0',
    date: '2026-05-29',
    highlight: 'Friends & invites',
    changes: [
      {
        kind: 'added',
        text: 'Friends list. Add a friend by username, see which friends are online and what they\'re doing (vs AI, hot-seat, ranked match), invite a friend to a specific game (your choice of shape, time control, ranked or casual). Invites you receive while you\'re in a game stay queued and appear the moment you\'re back on the menu. A ranked invite counts for Elo only if both sides chose Ranked; otherwise it\'s a casual match. After a multiplayer match you can add the opponent as a friend with one tap.',
      },
      {
        kind: 'added',
        text: 'Tell-a-friend: invite people to try DotDuel — they don\'t need an account yet. Uses your phone\'s share sheet or your email client; we never see their address. When they sign up, you get a friend request from them automatically.',
      },
      {
        kind: 'added',
        text: 'Settings → Privacy: choose who can challenge you (Everyone / Friends only / Nobody) and whether your live status is visible to friends.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.5.0',
    date: '2026-05-29',
    highlight: 'Backend cleanup',
    changes: [
      {
        kind: 'changed',
        text: 'Internal: multiplayer game state migrated entirely to the new transport. The old Realtime Database path is no longer used for game data. No visible difference — if anything, slightly snappier.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.4.4',
    date: '2026-05-29',
    highlight: 'Refresh goes home',
    changes: [
      {
        kind: 'fixed',
        text: "Hard-refreshing the page after a finished game now returns to the main menu instead of replaying the same Game Over screen on every reload.",
      },
    ],
  },
  {
    version: 'Alpha 0.1.4.3',
    date: '2026-05-29',
    highlight: 'Ready button + stale tab cleanup',
    changes: [
      {
        kind: 'fixed',
        text: 'Ready button now responds instantly when you tap it instead of waiting for the network round-trip, and vs AI the game starts the moment you press it (no waiting for the countdown).',
      },
      {
        kind: 'fixed',
        text: 'If you took over the multiplayer session on a second device, the first device no longer shows a phantom game over for the game you finished there.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.4.2',
    date: '2026-05-29',
    highlight: 'Session lock recovery',
    changes: [
      {
        kind: 'fixed',
        text: 'If a previous session got stuck holding the multiplayer lock, you can now tap the Multiplayer button to take over here instead of waiting for it to clear.',
      },
      {
        kind: 'changed',
        text: 'Stuck session locks now clear themselves twice as fast (45s instead of 90s) when the holding tab is gone.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.4.1',
    date: '2026-05-29',
    highlight: 'Multiplayer polish',
    changes: [
      {
        kind: 'fixed',
        text: 'Ready button now actually starts the game as soon as both sides press it (vs AI, that means as soon as you press it).',
      },
      {
        kind: 'fixed',
        text: 'First move of a match no longer takes 8-9 seconds before your opponent reacts.',
      },
      {
        kind: 'fixed',
        text: 'Signing in on a second device no longer accidentally drops it into your active game on the first.',
      },
      {
        kind: 'changed',
        text: 'Menu buttons aligned to the same size for a cleaner look.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.4.0',
    date: '2026-05-29',
    highlight: 'Multiplayer now works on more networks',
    changes: [
      {
        kind: 'fixed',
        text: 'Multiplayer now connects on networks that previously blocked the game server (Whalebone, AdGuard, NextDNS, Brave Shields, and similar DNS-level filters). The game uses a new transport path that travels over standard HTTPS and is not blocked by tracker-blocking lists. If multiplayer used to get stuck on the loading screen for you, try again.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.3.6',
    date: '2026-05-29',
    highlight: 'Clock display fix',
    changes: [
      {
        kind: 'fixed',
        text: 'Multiplayer clock display no longer flickers on each move.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.3.5',
    date: '2026-05-28',
    highlight: 'Friendly offline message',
    changes: [
      {
        kind: 'added',
        text: "If your network blocks the game server (common with mobile ad/tracker blockers like AdGuard, NextDNS, or Whalebone), Multiplayer now shows a clear explanation with troubleshooting tips instead of getting stuck on a loading screen. Single-player vs AI works offline as usual.",
      },
    ],
  },
  {
    version: 'Alpha 0.1.3.1',
    date: '2026-05-27',
    highlight: 'Mobile button fix',
    changes: [
      {
        kind: 'fixed',
        text: 'Multiplayer and Sign-out buttons sometimes did nothing on privacy-strict mobile browsers (Brave, Firefox Focus). The UI now transitions immediately and cleanup happens in the background.',
      },
    ],
  },
  {
    version: 'Alpha 0.1.3.0',
    date: '2026-05-27',
    highlight: 'Bot Army — never wait alone',
    changes: [
      {
        kind: 'added',
        text: "If no human is found within ~15s, you'll be paired with a ranked AI opponent (Pip, Cricket, Ranger, Knight, or Voidstar). They count for Elo and appear on the leaderboard.",
      },
      {
        kind: 'changed',
        text: 'Searching screen now tells you when a bot might step in.',
      },
      {
        kind: 'fixed',
        text: "Rematch button now hides when your opponent was a bot (bots don't accept rematches).",
      },
    ],
  },
  {
    version: 'Alpha 0.1.2.5',
    date: '2026-05-27',
    highlight: 'Signup fix follow-up',
    changes: [
      {
        kind: 'fixed',
        text: 'Picking a username now works even if a previous signup attempt left a half-finished profile',
      },
      {
        kind: 'added',
        text: "Sign-out button on the pick-name screen so you're never stuck",
      },
    ],
  },
  {
    version: 'Alpha 0.1.2.4',
    date: '2026-05-27',
    highlight: 'Signup fix',
    changes: [
      {
        kind: 'fixed',
        text: "Signing up with a new account no longer fails with a 'missing permissions' error when picking a username",
      },
    ],
  },
  {
    version: 'Alpha 0.1.2.3',
    date: '2026-05-26',
    highlight: 'Sharable links + security hardening',
    changes: [
      {
        kind: 'added',
        text: 'Browser tab icon and home-screen icon — the two DotDuel dots show up wherever you bookmark or install the game',
      },
      {
        kind: 'added',
        text: 'Share previews — pasting the DotDuel link into Discord, Telegram, Slack, or Twitter now renders a card with the wordmark and tagline instead of a blank box',
      },
      {
        kind: 'changed',
        text: 'Username changes now happen atomically — the old name is released and the new one claimed in the same operation',
      },
      {
        kind: 'changed',
        text: 'Behind-the-scenes security hardening — stricter content-security policy, server-side rate limits on account deletion and username checks, scheduled cleanup of finished games (within ~24h per privacy policy), and hashed UIDs in server logs',
      },
    ],
  },
  {
    version: 'Alpha 0.1.2.2',
    date: '2026-05-26',
    highlight: 'Multiplayer pacing + readability',
    changes: [
      {
        kind: 'added',
        text: 'Multiplayer board shape unlocks at 50 and 100 ranked games (Square then Rectangle)',
      },
      {
        kind: 'changed',
        text: 'Bullet (1 min) and Rapid (5 min) temporarily locked — only Blitz (3 min) available while the player base grows',
      },
      {
        kind: 'changed',
        text: 'Rules popover now says multiplayer is live',
      },
      {
        kind: 'fixed',
        text: "'DotDuel champion' and 'Impossible — defeated' titles were invisible on light themes",
      },
    ],
  },
  {
    version: 'Alpha 0.1.2.1',
    date: '2026-05-25',
    highlight: 'Theme polish',
    changes: [
      {
        kind: 'changed',
        text: 'Each colour theme now has its own text and wordmark colours instead of borrowing the default green',
      },
      {
        kind: 'fixed',
        text: 'Provisional badge was invisible on the Vintage Press parchment theme',
      },
    ],
  },
  {
    version: 'Alpha 0.1.2',
    date: '2026-05-25',
    highlight: 'UX polish',
    changes: [
      {
        kind: 'added',
        text: 'Theme picker now reachable from every screen via the footer',
      },
      {
        kind: 'added',
        text: 'Clock visible on mobile in multiplayer',
      },
      {
        kind: 'changed',
        text: "Last-move highlight now shows the opponent's dot, not yours",
      },
      {
        kind: 'changed',
        text: 'Win screen now tells you HOW you won (on time / on points / opponent resigned)',
      },
      {
        kind: 'fixed',
        text: 'Mobile popovers were impossible to close — close button now reliably reachable',
      },
      {
        kind: 'fixed',
        text: 'Footer pill wraps to a second line on narrow phones instead of being cut off',
      },
      {
        kind: 'fixed',
        text: 'Theme picker and other popovers are now properly scrollable when content is taller than the screen',
      },
      {
        kind: 'fixed',
        text: 'Popovers were unreadable on desktop when the cookie banner was visible — popup sizing now reserves room properly',
      },
    ],
  },
  {
    version: 'Alpha 0.1',
    date: '2026-05-24',
    highlight: 'DotDuel goes live!',
    changes: [
      {
        kind: 'added',
        text: 'Public alpha launch — multiplayer, ranking, themes, sun-friendly mode',
      },
    ],
  },
];
