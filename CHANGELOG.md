# Changelog

All notable changes to DotDuel will be documented in this file. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.6.2.0] - 2026-12-24

### Changed

- **Real recorded sounds** in the Godot game (web + Android): Kenney glass dot
  taps (5 takes), FluidR3 celesta line chimes, Sonniss UI/result cues; new
  wrong-tap, clock-low (once per game) and unlock cues; Christmas gets a real
  campfire loop, magic bells win and a menu-only music box. Sonniss-cut files
  are rebuilt by `godot/tools/make_sounds.py` and git-ignored (public repo);
  sources in `godot/assets/audio/SOURCES.md`. Public changelog line: "New sounds: real recorded dot taps, line chimes and win/loss sounds, plus new sounds for wrong taps, unlocks and a low clock. Christmas gets a real crackling fire and a music box."

## [0.6.1.0] - 2026-12-12

### Added

- **Hungarian (hu) and Croatian (hr) languages** in the React app and the
  Godot game (`src/i18n/hu.ts`, `hr.ts`; Godot blocks in `strings.gd`, `lang.gd`
  plural rule for hr; Android `values-hu`/`values-hr`). Auto-detected from
  `hu*`/`hr*` browser/device languages. Changelog history stays English for
  both (by choice). Translated + 3 review passes each (accuracy, grammar,
  gaming terms/length); no native human check yet.

## [0.6.0.0] - 2026-11-21

### Changed

- **Website switches to the Godot version** at `/`; the React app stays as a
  backup at `/classic/` (noindex), `/GodotV1/` forwards to `/`, the old service
  worker removes itself. GA4 ported to the Godot page (`public/dd-telemetry.js`).
  Public changelog line: "New game engine, completely revamped visuals and
  gameplay feel".

### Added

- **Day streak counts online games:** every finished ranked/friend game bumps
  the streak like the daily puzzle (`bump_streak`, UTC days). Menu greeting line
  and a once-a-day streak popup from day 2 (app + Godot web).
- **Android streak reminder** (Settings → Reminders, default 14:55 local) from a
  3-day streak; a WorkManager task asks `reminder_status(key)` first and stays
  silent if the player already played that day anywhere.
- Privacy policy: "Streak reminders (Android app)" item.

## [0.5.1.1] - 2026-11-21

### Changed

- Claim-phase message when a tapped dot has nothing to take: "Only unclaimed
  lines are left." (was "No unclaimed line through that dot."), all six
  languages (`game.nothingToClaim`).

## [0.5.1.0] - 2026-11-18

### Added

- **Christmas sound set** (`src/audioXmas.ts`), fully synthesized, no samples:
  bauble-glass dot clinks (pitch per player), glockenspiel line runs, sleigh-bell
  claims, a Jingle Bells win, a We Wish You a Merry Christmas draw, a soft
  descending loss. Melodies are our own renditions of public-domain carols.
  Selected per theme via `ThemeArt.soundSet`.
- **Procedural fireside ambience** on the Christmas menu: fire roar, gusting
  wind, wood crackles and a distant sleigh now and then (`startFireside`).
  Christmas no longer inherits Forest & Pearl's stream/wind ambience.
- **Campfire in the Christmas background** (portrait and landscape), placed
  low-left so the tree, Resign button and a future bottom ad never cover it.

### Changed

- **Christmas tree sprite** repainted; its snow drift is feathered and toned to
  match the background snow under the vignette. Metrics re-measured in
  `src/themeArt.ts`.

### Fixed

- Switching theme now stops the previous theme's menu ambience.

## [0.5.0.0] - 2026-11-17 (Android 1.14, versionCode 16)

### Added

- **Christmas wreath** around the Square and Rectangle boards (game + share
  card): a painted nine-slice frame (`board.frame`, `frameSlices()` in
  `src/themeArt.ts`); corners as painted, sides repeated a whole number of
  times. Landscape no longer zooms full-bleed boards (tree, wreath) past
  their box (`.board-full-bleed`).

### Changed

- **Alpha → Beta.** The version label is now `Beta 0.5.0.0` (`src/version.ts`);
  nothing parses the prefix (footer, console log, `record_client` app version).
  First step toward opening Google Play production.
- **New app logo** (two glossy spheres joined by a light line): Play icon,
  Android launcher (adaptive + themed + legacy + round), splash, PWA icon,
  favicon, apple-touch icon, all built by `scripts/build-icons.mjs` from
  `art-src/store/icon-master.png` + `icon-spheres.png` (replaces
  `build-android-icons.mjs`).
- **New link preview** (`public/og-card.png`): the carved forest sign with
  the name on it. Source art + composer in `art-src/store/`.
- **Store screenshots** for Beta in `play-store/screenshots-beta/` (phone,
  7" and 10" tablet; 3 Christmas shots to swap out after 15 Jan).

## [0.4.28.0] - 2026-11-17 (Android 1.13, versionCode 15)

### Added

- **Christmas theme** (seasonal, 17 Nov – 15 Jan, web + app; `?theme-preview=christmas`
  previews it any time). Red (P1) vs gold (P2) baubles, red/gold tinsel lines
  (red gets a soft white halo, `board.lineGlow`), snowy pine-forest
  background, snowy header sign, snowfall instead of fireworks on a win.
  Triangle: the board is a painted tree (`board.tree` + `treeBox()`),
  pointing up; Square/Rectangle keep the fir-needle felt (wreath frame
  pending art). Art prompts: `docs/art/sheet-christmas.md`. Non-English
  theme taglines are drafts.

### Changed

- **Unclaimed lines** (vs easy bots on Triangle, and the lesson): a static
  glowing outline around the whole line (straight sides, soft corners; a
  circle for 1-point lines) in the theme's accent, instead of a dashed
  stroke over the dots. No blur filter.

### Fixed

- **Share result was slow** - the card was encoded as a 4.5 MB PNG, then
  re-encoded to JPEG. Now one JPEG straight from the canvas (~15x faster,
  0.5 MB), drawn ahead while Game Over is shown; PNG only for Copy image.
  Downloads are `.jpg`.
- **Share dialog buttons changed size on tap** - `fitText` refitted labels
  one by one from a half-shrunk row, and pill buttons grew to 42px on
  (sticky) hover.

## [0.4.27.2] - 2026-11-17 (Android 1.12, versionCode 14; vc13 was built but superseded)

### Changed

- **Uppercase button labels** (`styles.css`): every button except names,
  language/theme/brand names, inline text links and card descriptions.
  Painted menu-button titles shrink to fit (`fitText.ts`) instead of ending
  in an ellipsis. Not in the in-app changelog (user choice).

### Security

- **Edge Functions use the new secret key** (`_shared/keys.ts` reads
  `SUPABASE_SECRET_KEYS`), so the legacy service_role JWT can be disabled.
  `submit-move` now runs with `verify_jwt = false` (it checks the caller
  itself); the keep-warm cron ping used to get a 401 from the gateway.

### Fixed

- **"Share DotDuel" / invite opened the email app in the Android app** - an
  Android WebView has no `navigator.share`, so the button fell through to the
  `mailto:` branch. In the app it now opens the system share sheet via
  `@capacitor/share` (`TellAFriendButton.tsx`); the web flow is unchanged.
- **"Opponent found" flashed at launch** - a pairing left over from a game
  that ended while the app was closed sent the app to the match screen before
  the game had loaded. From the menu/lobby the jump now waits until the game
  is loaded and still running (`pairedGameLive` in `App.tsx`).
- **White frame between the Android splash and the menu** - the WebView and
  window background now use the splash colour (`capacitor.config.ts`,
  `styles.xml`).
- **Data export failed silently** - a failed cloud read now fails the export
  (it used to produce a file missing the profile or matches) and the Profile
  popover shows `profile.exportFailed`.

### Added

- **Caps on friend requests and invites** - migration
  `20261117000000_social_pending_caps.sql`: at most 10 unanswered friend
  requests and at most 10 invites per 5 minutes per player
  (`TOO_MANY_PENDING`); the client shows `friends.tooManyPending` /
  `invite.tooManyPending`. **Needs the migration applied in production.**
- **Privacy policy** (`public/privacy.html` + in-app text, six languages):
  states that we record whether the website, the Android app or both are
  used, and the last app version.

## [0.4.27.1] - 2026-11-15 (Android 1.10, versionCode 12)

### Added

- **Android update prompt** - Google Play's in-app update dialog (flexible
  flow) via `@capawesome/capacitor-app-update` 8.1.1 (MIT, $0). Checked at
  launch (`src/appUpdate.ts`); the download runs in the background and the
  install is finished only while the app is in the background or at the next
  launch, never mid-game. A declined prompt stays quiet for 3 days. Play
  installs only: on a sideloaded build the check fails and is ignored.

### Fixed

- **"Download my data" did nothing in the Android app** - an Android WebView
  ignores a blob `<a download>` click. The app now writes the JSON to its
  cache and opens the system share sheet (`downloadMyData`,
  `src/cloud/account.ts`); the web download is unchanged.
- The export now includes every `dotduel:` localStorage key instead of a
  hand-kept list that had fallen behind (settings v2, achievements, language).

## [0.4.27.0] - 2026-11-13

### Added

- **Quick ranked game** shelf on the home menu: one tap claims the session and
  joins the 3-minute Triangle queue (`quickRanked` in `App.tsx`), skipping the
  lobby. Signed out it sits last and opens sign-in; signed in it sits first.
- **Engine tests + PR check.** `npm test` (Vitest, MIT, dev-only) covers board
  geometry, scoring, claims, full bot games and unlocks; `.github/workflows/ci.yml`
  runs tests + build on every pull request.

### Changed

- **Locked shapes and levels say how to unlock** ("Beat Easy on Triangle",
  "Beat Beginner to unlock") instead of "Locked". The old tooltip said "Hard";
  the rule in `storage.recordWin` is Easy.
- **Smaller first download.** Non-English languages and eight popovers are
  separate chunks: main bundle 1,168 kB -> 694 kB (gzip 368 -> 206 kB).
- Footer "How to play / Settings / Privacy" are real buttons, not `href="#"` links.
- About / guide / privacy copy: no ads claim, Android "in testing", Google-only
  sign-in, one "last updated" date, one wording for unclaimed lines, Impossible
  bot "three moves ahead".

### Fixed

- **Silent rating-update failure.** `finalize_game` errors are logged and
  retried once (`finalizeGame` in `_shared/bot.ts`). Needs a function deploy.
- **Daily puzzle accepted any score.** Migration
  `20261113000000_daily_score_guard.sql` rejects scores outside 0..board total
  (stopgap; server-side replay is the full fix). NOT yet applied.

## [0.4.26.5] - 2026-11-13 (shipped with 0.4.27.0)

### Fixed

- **Online game races.** A move, resign, timeout or abort now only lands on a
  still-active game on the turn it was validated against (`submit-move`,
  `_shared/bot.ts finish()`), so a late request can no longer overwrite a
  finished game or flip its result. Resign re-reads and retries.
  `finalize_game` takes a per-game advisory lock so Elo can't apply twice
  (migration `20261110000000_finalize_game_lock.sql`, applied 2026-11-10).
- **Blank screen on crash.** A React error boundary now shows a localized
  "Something went wrong / Reload" screen and reports `app_crash` to analytics.
- Edge Functions no longer return raw error text to clients (logged server-side).

## [0.4.26.4] - 2026-11-09

### Fixed

- **Surprise reload + "playing on another device" lockout.** After a deploy,
  the web app reloaded itself a few seconds into the first visit - even mid
  ranked game - and the reloaded page was then locked out of multiplayer for
  up to 45 s while the match kept running. Updates now wait for a safe moment
  (tab backgrounded on the menu, or back on the menu after a local game), and
  a reloaded tab releases and reclaims its own one-device lock, resuming the
  match. Details in `bugs.md`.

## [0.4.26.3] - 2026-11-06

### Changed

- **Ads switched off** on the web and in the Android app until the player base
  grows. `ADS_ENABLED = false` (`src/ads.ts`) removes the web ad boxes, the
  AdMob banner, its "Advertisement" divider and the in-app ad-consent form;
  `public/consent-default.js` no longer loads the AdSense script (and with it
  Google's ad-consent message). The Privacy popover switches to its no-ads
  wording automatically. Analytics consent is unchanged.

## [0.4.26.2] - 2026-11-03

### Changed

- **Centred popup headers** - every popover title (painted title banner and
  the plain-theme heading) and its tagline are now centred. The header keeps
  symmetric side gutters as wide as the close button, so a long or enlarged
  title wraps instead of running under the X; a banner title that still
  overflows shrinks to fit (like the painted buttons), and with enlarged text
  on a narrow phone the title drops below the X to get the full card width.
  The share dialog's title is centred the same way.

## [0.4.26.1] - 2026-11-02

### Fixed

- **Sideways menus on short screens** - with a mobile browser's bars the
  landscape viewport can be ~260px; the bot-level list (5 plaques) overflowed
  above and below the screen and couldn't be scrolled. Plaques and the header
  sign now also size from the height, and the menu centres with
  `align-content: safe center` so anything taller still scrolls.

## [0.4.26.0] - 2026-11-02

Accessibility, rotation and app ads (branch `android-v8`). Android 1.7
(versionCode 9).

### Added

- **Rotation** - orientation is no longer locked (WCAG 1.3.4). Short landscape
  layouts for menus, game (board centred, cards beside it, Resign under the
  left card), lesson and game-over.
- **Enlarged text up to 200%** (EAA / WCAG 1.4.4) - browser and Android system
  font size; screens scroll vertically only when text is enlarged.

### Changed

- **Accessibility batch 1** - faster rankings, focus kept inside dialogs, pinch
  zoom allowed.
- **App ads** - themed "Advertisement" strip above the AdMob banner; the
  reserve includes the navigation-bar inset; sideways the banner is a centred
  320x50 with the footer split around it, rebuilt on rotation.
  `@capacitor-community/admob` 8.0.0 -> 8.3.0 (MIT).
- **Fit-text buttons**, equal player cards, "pts left" centred on every screen,
  bolder unclaimed-line dashes.

## [0.4.25.0] - 2026-10-27

Tester bug fixes. Android 1.6 (versionCode 7).

### Added

- **Language picker on the first-visit welcome card** - the footer picker sits
  under the card's overlay, so first-time visitors had no way to switch.

### Fixed

- **Clock timeouts** - the timeout claim uses server-corrected time and
  retries; a tap at 0:00 claims the timeout instead of drawing a dot; new
  `clock_timeout_sweep` pg_cron job (every 20 s) ends expired games when no
  client is around (applied to prod 2026-10-27).
- **Settings in online games** - the popover now renders on the multiplayer
  game screen.
- **Post-game "Add as friend"** - names the opponent, not you, when you are P2.

## [0.4.24.0] - 2026-10-26

Painted Forest & Pearl renewal, achievement medals, rankings, first-visit
welcome card (PRs #30-#32). Android 1.5 (versionCode 6).

### Added

- **First-visit welcome card** (`WelcomeCard.tsx`) - intro sentence, four
  steps (colour, finish, complete several, claim), lesson / skip buttons and a
  guide link; "I know how to play" fades in after 3 s; all 6 languages.

### Changed

- **Result share card** - painted Forest & Pearl style, verdict translated,
  points label next to each score.
- **Claimed lines solid again** - the 0.4.23.0 fade of older strikes is
  removed; the painted line art is denser.
- **Achievement medals** - painted frame per tier and painted glyphs in
  Forest & Pearl (other themes keep the drawn badges).

### Fixed

- **Rankings** - no sideways scrolling on phones; number columns hug their
  content and the leaderboards are compact on desktop.
- **Text flash on load** - the crawler intro in `index.html` is hidden from
  players; `data-theme` is set before first paint; the default background is
  preloaded.

## [0.4.23.0] - 2026-10-20

Onboarding review, batch 2.

### Added

- **Losing-streak help** — after 3 losses in a row against the same bot
  (shape × level, `settings.aiLossRun`), the game-over card shows a tip and a
  button to play one level lower. The bot itself does not change.

### Changed

- **Unclaimed lines** — one dashed stroke, shown only vs Beginner/Easy/Medium
  bots on Triangle, hardcoded in `effectiveShowRings`; Hard and Impossible
  never show them. The in-game "See unclaimed lines" switch and the
  `showClaimableLines`/`showClaimableLinesL4` settings are removed.
- **Older strikes fade** — all but the last two fade until the game ends.
- **Lesson polish** — "Your dots" swatch on the first step; the Coach has its
  own gold avatar (was the Beginner bot's); "+N" label 1.6× dot radius; end-card
  score 2.4rem (was overridden by `.confirm-card p`); tap-hand fingertip rests
  on the dot's rim; "pts left" hidden; shorter Lithuanian claim copy.
- **No ads in a new player's first 3 games.**
- **No Resign button in a new player's first game** (back arrow still leaves).

### Fixed

- **Empty ad box** — no placeholder box when no ad is served.

## [0.4.22.1] - 2026-10-19

### Fixed

- **Matchmaking art** — the "Searching…" and "Opponent found!" cards use the
  Forest & Pearl card frame, and the painted primary button (Ready!, Learn by
  playing, lesson end card) no longer shows the old glossy highlight as a grey
  box over its top half.

## [0.4.22.0] - 2026-10-19

Fixes from the onboarding review (UX + UI agents, 8 simulated player types).

### Fixed

- **Lesson endgame** — when no empty dots are left, the Coach says so and the
  tap hand points at the longest unclaimed line (`claimTarget` in
  `src/onboarding/coach.ts`); the idle tip also covers claims. The free-play
  Coach now takes the smallest unclaimed line, so the endgame pile drops from
  8 to 3–5. The board's own one-time "all dots placed" pop-up is skipped in
  the lesson.
- **Tap zones** — every tappable dot (empty, or a coloured dot that claims a
  line) now answers taps anywhere in its cell (half the dot spacing); claims
  used to need a tap on the drawn dot (~16–20 px on phones).

### Changed

- **Easy/Medium softened** — Easy takes the biggest line 60% of the time
  (was 85%), Medium plays safe 10% of the time (was 40%). Child 6–8 first
  beats Easy in ~9 games (was ~51 after 0.4.20.0); older adults beat Medium
  78% of the time (was 30%).
- **One term: "unclaimed line"** in the Coach, badge, toggle, help, rules and
  Guide pages (all 6 languages). The rules no longer claim the game never
  marks them (it does vs bots on Triangle, except Impossible); the Strategy
  page describes the new three-move Impossible bot.

## [0.4.21.0] - 2026-10-19

### Changed

- **Impossible (L5) looks three moves deep** (`src/ai.ts`) — my move, every
  reply, then my best follow-up (full width, threat-ordered with cut-offs),
  replacing the top-10 two-move search. Pending split modelled as "whoever
  moves next takes the biggest". Beats L4 ~80% on Triangle/Rectangle and ~70%
  on Square over 200 games; slowest move < 10 ms on desktop. Online ranked
  bots unchanged until the Edge Function engine copy is redeployed.

## [0.4.20.0] - 2026-10-19

### Changed

- **Bots L1–L3 a little stronger** (`src/ai.ts`) — Beginner finishes a line
  ~35% of the time instead of playing purely at random; Easy takes the biggest
  line ~85% of the time instead of only corners/5+ lines; Medium stays greedy
  and, when nothing scores, ~40% of the time avoids dots that hand the opponent
  a line. Hard/Impossible unchanged. Ladder check: `npm run simulate:ladder`.
  Online ranked bots unchanged until the Edge Function engine copy is
  redeployed.

## [0.4.19.0] - 2026-10-19

### Added

- **First-game lesson (Coach)** — welcome card for brand-new players, then an
  interactive game vs the Coach on a part-filled Triangle: tap a corner,
  finish a line, finish two lines at once (only the longest scores), claim
  the waiting line, find a line alone, then free play. Spotlight, line bands
  and a tap hand (3 taps, then still) via `Board`'s optional `coach` prop.
  "Play lesson" on the home screen and in How to play. One-time "two lines
  at once" tip for new players in real games.

## [0.4.18.0] - 2026-10-19

### Changed

- **One help window** — "How to play" and "Rules" merged into one popover with
  Step by step / Rules tabs; Rules removed from the footer; website page renamed
  "Guide"; Guide/Strategy links in the help window's bottom bar and a Guide pill
  on the home screen.

### Added

- **Guide inside the Android app** — guide pages bundled offline
  (`build-pages --app`); hidden during clocked games.

### Fixed

- **Title banner** — bottom padding was a width-relative %, pushing titles off
  the top of the ribbon on wider phones.

## [0.4.17.0] - 2026-10-18

### Added

- **Guide pages** — How to play, Strategy, About & FAQ and Changelog as static
  HTML pages in English and Lithuanian (`scripts/build-pages.ts`, `site/`), a
  generated sitemap, a readable homepage intro, and links from the Rules
  popover. Fixes AdSense "low value content" (crawler saw an empty page).

## [0.4.16.0] - 2026-10-18

### Fixed

- **Resume offline games** — vs-AI / hot-seat games saved each move
  (`dotduel:activeGame:v1`), resumed on launch; validated against the board,
  crash-loop guard.
- **Claim-phase hint** — when all dots are placed, a one-shot hint over the
  board; tapping a dot with nothing to claim shakes it and says so.
- **Sign-in cards** — signed-out "Sign in to play" cards open the sign-in popover.
- **Theme picker** rendered twice on the home menu.
- **Double-tap on Start / Play again** no longer places a dot (350 ms input guard).

### Changed

- **Public names** — new Google sign-ups pick their game name (no auto handle
  from the full Google name); accented Latin letters allowed.

## [0.4.15.0] - 2026-10-17

### Changed

- **Painted surfaces** — primary buttons, card frame (popovers, dialogs,
  game-over, language list) and title banners from a new Gemini sheet, via
  `src/themeArt.ts`; all Forest & Pearl art now goes through the art contract.
- **Art PNG → WebP** — 6.9 MB → 0.8 MB; offline precache 9.95 → 2.94 MB.
- **Achievement toasts paused** (`SHOW_ACHIEVEMENT_TOASTS`); unlocks still record.

### Fixed

- **Bot opener server-side** — `request-bot-match` plays the bot's opening move
  when it's P1 (old clients were auto-aborting); bot writes guarded by status +
  turn (a resign during the think delay could be overwritten).
- **QA pass** — game-over / theme-picker scrolling, stranded score floaters,
  resign + hot-seat leave confirms, translations (default names, rotate prompt,
  daily puzzle, board aria), unblock UI, avatar colour rings, rankings table at
  320px, footer tap targets / separators, focus styles.

## [0.4.14.0] - 2026-10-17

### Changed

- **Menu header** — the DotDuel wordmark and tagline plaque are one painted
  sign (`header-combined.webp`, 94 KB, replacing 1.03 MB of PNGs) with the
  greeting set into its panel.
- **Plaque menu buttons** — menu cards and account pills use stretchable
  painted plates (three-slice `border-image`); text-only except the shape and
  bot pickers. Theme art now goes through `src/themeArt.ts`; prompts and the
  processing script (`scripts/process-art.mjs`) are documented in `docs/art/`.
- **Language + theme controls** moved from the menu corners into the footer.
  The home menu fits one screen down to ~560px visible height.
- **Phone score strip** — under 720px the two player cards are replaced by one
  strip (full names, rating, large centred score, ranked clocks).
- **Android 1.2** (versionCode 3) for closed testing.

### Fixed

- **Ranked bot matches** — the first mover is a coin flip (was always the
  human). When the bot is P1 the client sends `submit-move { kind: 'botStart' }`
  after its board loads; `bot_fallback_sweep` coin-flips too.

## [0.4.13.0] - 2026-10-11

### Added

- **Daily results calendar** — the daily-puzzle leaderboard is now a month
  calendar (`PuzzleLeaderboardPopover.tsx`). Each day shows the winning score;
  tapping a day lists every player who finished it, best first (ties: who
  finished first), with the day's board and bot level. Reads
  `daily_leaderboard` / `daily_puzzle_defs` directly (already public-read
  under RLS), one month at a time.
- **Privacy policy** — daily puzzle results are now disclosed (what is stored,
  shown publicly, kept 24 months). Enforced by `daily_results_retention_sweep`
  (`supabase/migrations/20261011000000_daily_results_retention.sql`).

## [0.4.12.4] - 2026-08-04

### Fixed

- **Multiplayer move vanishing** — a network hiccup could silently discard a
  placed dot. `sendMove` now retries; if it still fails the player sees a
  clear message instead of the dot disappearing.

## [0.4.12.3] - 2026-08-01

### Fixed

- **Phone player cards line up** — avatar, name and score sit in the same
  grid slots on both cards. (Superseded by the 0.4.14.0 phone score strip.)

## [0.4.12.2] - 2026-08-01

### Fixed

- **More strings translated** — AI opponent name, victory-card image/text and
  connection-status screens.

### Added

- **Changelog translations** — every past entry in lt/es/pt/pl/cs.

## [0.4.12.1] - 2026-08-01

### Fixed

- **Player cards forcing the board to shift/shrink on phones** — the mobile
  card row (avatar · name · rating · score) used `flex-wrap: wrap` with the
  score's box width driven purely by its digit count (`min-width: 0`). Once a
  score crossed a digit boundary (e.g. 99 → 106), the row no longer fit on one
  line and wrapped, growing that card's height (54px → 87px). `.game-body` is
  a CSS grid (`auto 1fr` rows, `align-items: stretch`), so the taller card
  stretched **both** cards' row and squeezed/shifted the board (`1fr` row)
  below it. Fixed by giving `.player-score` a reserved `min-width: 3ch` (max
  realistic score is 3 digits) plus `font-variant-numeric: tabular-nums`, so
  the card's content width never depends on the score value.

## [0.4.12.0] - 2026-07-26

### Fixed

- **Polish pass (internal-testing bugs)** — language picker moved top-left so
  it no longer overlaps the logo; phone player cards mirror each other;
  hot-seat colour swatches follow the theme; Android back button/gesture
  steps back through menus instead of exiting (ranked games and daily
  attempts still confirm first).

## [0.4.11.0] - 2026-06-17

### Added

- **“How to play” tutorial** — a carousel of looping scenes that drive the REAL
  engine (`applyMove`/`applyClaim`) through scripted moves, so the tutorial can
  never drift from the game. Scenes: place a dot, corner = 1pt, complete a line,
  biggest-only + claim several pending, Triangle 3 directions, Square 4
  directions (`src/components/howto/sceneBuilders.ts`, `HowToPlayPopover.tsx`).
  Carousel honours `prefers-reduced-motion` (freezes on the completed frame),
  tap-to-pause, swipe + arrow nav, 24px dot tap targets. Opened from the footer
  next to Rules. Captions localized in all 6 languages.

### Changed

- Colour-theme picker moved from the footer into **Settings → Appearance** to
  make room for the “How to play” link (still reachable from the menu top-right).

## [0.4.10.1] - 2026-06-17

### Fixed

- Achievement-unlock toast and the language popover are now opaque + blurred
  (stacked glass tint + `backdrop-filter`) instead of see-through over content;
  toast enlarged (padding/font/badge).
- Sign-in on a new device no longer floods achievement toasts for badges earned
  elsewhere: the stat-backfill now waits on `syncAchievementsOnSignIn` (gated by
  `achCloudSynced`) so the first pass silently absorbs the cloud set.
- `corner` / `biggest-line` / `line-8` achievements now actually unlock — the
  GameOver handler never passed `scoredCorner`/`maxLine` to `recordLocalGame`;
  now computed from P1's `state.completed` lines via board geometry.

## [0.4.10.0] - 2026-06-17

### Changed

- **Full app localization** — extended i18n beyond the menus to the entire app:
  Profile, Sign-in, Username picker, Friends + Invite (button/popover/dialog/
  toast), GameOver, the multiplayer flow (lobby, matchmaking, match-found,
  clock), Rankings (global + local + head-to-head), the daily-puzzle
  leaderboard, the result-share dialog, SidePanel stats, and all 97
  Achievements (titles + descriptions, via per-language overrides that fall
  back to the catalog). ~640 new source keys across 6 languages, all wired
  through `useT()` / shared `t.shapes`/`t.difficulty`/`t.timeControls`/
  `t.friendStatus` maps. Achievement text routes through
  `achievements/localize.ts` so a missing translation degrades to English.

### Fixed

- Temporarily disabled the forced sign-in gate (`LOGIN_GATE_ENABLED=false`) so
  Google's crawler and signed-out visitors land on the game, not a login wall
  (AdSense review). The menu still offers Sign in → Profile.

## [0.4.9.0] - 2026-06-16

### Added

- **Languages** — full UI localization in six languages: English, Lithuanian,
  Spanish, Portuguese (pt-BR), Polish and Czech. Custom zero-dependency i18n
  (`src/i18n/`, `en.ts` is the typed source of truth); language picker in the
  menu top-right. Each language applies its own plural/grammar rules; the GDPR
  privacy policy is fully translated. Reviewed via per-language native-reviewer
  passes.
- **Automatic language detection** — the app starts in the player's language:
  browser preferences on the web, real device locale on the native app (via
  `@capacitor/device`). An explicit pick is remembered and always wins.

## [0.4.8.0] - 2026-06-16

### Added

- **Achievements** — 100 badges earned through play (Bot mastery per shape ×
  level, win streaks, daily puzzle, day streaks, total-game milestones, ranked,
  lines, social). Under **Rankings → Achievements**; greyed until earned then
  lit in the theme's two dot colours; a "🏆 Achievement unlocked" toast on earn;
  pin one to show beside your name in-game. Offline-first (local single-player
  unlocks with no network); syncs to Supabase once the achievements migration
  is applied. ~13 badges (line-length, social events, ranked upset/rematch)
  await their event hooks. Catalog: `src/achievements/`; migration:
  `supabase/migrations/20260615010000_achievements.sql` (not yet applied).

## [0.4.7.0] - 2026-06-15

### Changed

- Main menu reorganised into three sections — Single player, Multiplayer,
  Rankings — each opening a list of full-width cards with their own icons.
- Computer opponents renamed from "AI" to "Bots" throughout (display only;
  local stats keys unchanged).
- Shape and difficulty pickers restyled as the same full-width cards: board
  shapes shown as dot-cluster icons, bot levels as their escalating faces.

### Fixed

- Android app is locked to portrait — tilting no longer rotates the app or
  shows a rotate prompt.

## [Unreleased]

### Added

- **QR code on the share card + private referral codes** (0.4.6.0). The
  victory card carries a white "Scan to play" QR tile (bottom-right, drawn
  after the film grain, modules at integer device pixels so JPEG can't smear
  them; `qrcode-generator` 2.0.4, MIT, zero deps). The QR and all invite /
  share links now carry `?ref=<CODE>` — a random 6-char per-player code
  stored in `profiles.referral_code` — instead of the account uuid, so
  nothing identifiable leaks into URLs. New write-once attribution:
  `claim_referral(code)` records `profiles.referred_by/referred_at` for
  accounts younger than 48h (guard-trigger protected, self/double/bot claims
  refused), so referrals made now can earn reward months when monetization
  ships. Legacy `?ref=<uid>` links still auto-friend but don't attribute.
  Migration: `supabase/migrations/20260612020000_referrals.sql`.

### Fixed

- **Share card fidelity + resolution** (0.4.5.1 / 0.4.5.2). Strikes on the
  card were ~3× thicker than `Board.tsx` proportions — a finished Square
  (40 struck lines) rendered as a bright mesh burying the dots; now exact
  in-game ratios (strokeWidth `r*0.42`, outer ×0.575, inner ×0.22,
  overshoot 5R/3, opaque). "pts" overlapped the daily score because
  `measureText` ran after `ctx.restore()` reverted the 132px font. Card
  now renders at **2×** (2400×1260, `SCALE` const + `ctx.scale`) so it
  survives full-screen viewing in Messenger/WhatsApp: the six
  `shadowBlur`/offset sites scale explicitly (canvas shadows are
  device-space), grain draws transform-reset to stay 1-px film grain.
  Share-sheet file ships as full-res JPEG q0.9 (~0.5MB vs ~6MB grainy
  PNG); clipboard/download/preview keep PNG; dormant unfurl upload pinned
  to 1200×630 (110KB, under the 400KB bucket cap).

### Added

- **Play Store readiness** (0.4.5.0). Release signing wired into
  `android/app/build.gradle` via git-ignored `android/keystore.properties`
  (template: `keystore.properties.example`); `npm run build:android-release`
  (vite mode `androidrelease`) is now the ONLY build that serves real AdMob
  ads — every other build (dev, plain `npm run build`, emulator) uses
  Google's test unit, so the real unit can never collect fake impressions.
  `gradlew bundleRelease` verified producing a 7 MB `.aab`. Android hardware
  back button (`@capacitor/app`, official plugin, MIT, $0): closes any open
  dialog (synthesizes Escape), exits only from the menu, ignored mid-game.
  Plain-language submission walkthrough in `PLAY_STORE_GUIDE.md` (keystore,
  Data Safety answers, IARC, listing assets).
- **Native Google sign-in on Android** (0.4.5.0). The Capacitor app now
  uses the OS account picker (Credential Manager via
  `@capgo/capacitor-social-login` 8.3.22, MPL-2.0 — file-level copyleft,
  dependency-use doesn't affect app code, $0) → id-token →
  `signInWithIdToken` (the existing dual-auth bridge fn). Replaces the
  web `signInWithOAuth` redirect on native, which stranded the session in
  an external browser tab (redirect target `https://localhost` + no deep
  link back) and showed the raw `<ref>.supabase.co` domain on Google's
  consent page. Web sign-in unchanged. Requires `GOOGLE_WEB_CLIENT_ID`
  (same client ID as Supabase's Google provider) in
  `src/auth/supabaseAuth.ts` + an Android OAuth client (package +
  signing SHA-1) in Google Cloud — see PLAY_STORE_GUIDE.md Part 2.5;
  until then the native button shows a friendly "not configured" error.
- **Leaderboard loading skeleton + error retry** (0.4.5.0). Global
  leaderboard shows 8 pulsing placeholder rows in the final table layout
  while loading; `watchLeaderboard` gained an `onError` callback so network
  failures render a "Couldn't load — Try again" state instead of the
  misleading "no games yet" empty state.

### Changed

- **Game-screen GPU diet** (0.4.5.0, from the 2026-06-12 perf review). The
  `dot-shadow` SVG blur filter now applies ONLY to the last-placed dot
  (was: every colored dot = 36–63 offscreen render targets per frame — the
  exact escalation bugs.md predicted); `backdrop-filter` removed from the
  three surfaces alive during play (`.game-topbar`, `.side-panel`,
  `.app-footer-inner` — replaced with `--glass-bg-strong` tint; menu
  popovers keep their blur); completed-line lookups and the convex-hull
  felt paths memoized in `Board.tsx`. Fonts moved to `public/fonts/` with
  `<link rel="preload">` in index.html (kills the late-font swap on 3G).
  Verified non-issues during the same review: multiplayer optimistic UI
  already shipped (the CLAUDE.md "move latency" open thread was stale) and
  the matchmaking screen already shows an elapsed-seconds counter.
- **Privacy policy corrected** (0.4.5.0). `public/privacy.html` + the
  in-app popover still claimed Firebase processed our data — corrected to
  Supabase, added Android app + AdMob disclosures (required for the Play
  Data Safety form), popover now links the canonical web URL.

- **Share-a-result victory cards** (0.4.4.0, strategic plan Phase 3 —
  post-game viral). New "📤 Share result" button on GameOver for ALL
  modes (vs-AI / hot-seat / multiplayer / daily), hidden only for
  aborted matches. On tap, `src/share/victoryCard.ts` renders a
  1200×630 PNG on an offscreen canvas — theme-aware (reads the active
  theme's CSS vars), og-card aesthetic, with the REAL final board
  (every dot + completed-line strikes) and outcome-tuned copy from
  `src/share/resultShareText.ts` (ranked → Elo delta, daily → puzzle
  score, vs-AI → level beaten, hot-seat → final score). The shared
  link carries `?ref=<uid>` for signed-in users (existing referral
  pickup), clean URL for anonymous. Share cascade: native app →
  `@capacitor/filesystem` cache write + `@capacitor/share` sheet;
  web → `navigator.share` with the File; fallback → PNG download +
  clipboard. Blob generated on demand, nothing persisted. New
  telemetry: `result_share_clicked` / `result_share_completed`
  (mode, outcome, share_method). New deps `@capacitor/share` +
  `@capacitor/filesystem` (official Capacitor plugins, MIT, $0).

### Changed

- **Removed the in-game contextual hint popups** (0.4.3.0). The five
  reactive speech bubbles (`hintFirstScore` / `hintBiggestOnly` /
  `hintOverlapMiss` / `hintPendingClaim` / `hintNearEnd`) were stomped
  by the AI's ~450ms reply in vs-AI before they could be read, while
  still burning their once-per-lifetime flag. Dropped `tryFireHint`,
  the `activeHint` state, the `HintBubble` render + `wrapText`, and the
  `HintKey` settings flags + 60-day reset. The learning rings, "See
  unclaimed lines" toggle, and Rules popover remain as the teaching
  layer.
- **Accessibility — 12px minimum text size** (0.4.3.0). Raised every
  sub-12px `font-size` (down to `0.55rem` ≈ 8.8px at the 16px root) and
  one `clamp()` floor to the `0.75rem` / 12px EN 301 549 / WCAG minimum.

### Added

- **Share previews and browser-tab icon.** New `public/og-card.png`
  (1200×630, rendered from `public/og-card.svg` source-of-truth via
  `scripts/build-assets.mjs` + sharp) makes shared DotDuel links
  render with the two-dot wordmark on Facebook / Twitter / Discord /
  Telegram / Slack / iMessage. New `public/favicon.svg` + 32px PNG +
  180px Apple touch icon + 512px maskable icon + `site.webmanifest`
  cover browser tabs, iOS Home Screen, and Android PWA installs.
  `index.html` wired with `<link rel="icon">`, `apple-touch-icon`,
  and `manifest`. The pre-existing `og:image` meta now resolves to
  a real file.

### Changed

- **Security audit fixes — H-1, H-2, M-1, M-2, M-3, L-3, L-5.**
  - **H-1**: `deleteAccount` Cloud Function now requires re-auth
    within the last 5 minutes (`request.auth.token.auth_time`),
    preventing stolen-session account deletion.
  - **H-2**: Strict `Content-Security-Policy` meta tag in
    `index.html` allow-listing first-party + Firebase + Google
    Analytics origins; `frame-ancestors 'none'` blocks
    clickjacking; `X-Content-Type-Options: nosniff` and
    `Referrer-Policy: strict-origin-when-cross-origin`.
  - **M-1**: Username availability check moved to a new
    `checkUsernameAvailable` callable Cloud Function (server-side
    rate-limited and case-normalised) so the `usernames`
    collection can't be cheaply enumerated by reading every doc.
    `src/cloud/usernames.ts` `checkAvailability()` now invokes
    the callable.
  - **M-2**: New `cleanupFinishedGames` scheduled function runs
    every 6 hours and deletes finished RTDB `games/{id}` nodes
    older than ~24h, honouring the PRIVACY.md commitment.
  - **M-3**: New `enforceRateLimit()` helper backed by
    Firestore `rateLimits/{bucketId}` per-minute counters.
    Applied to `deleteAccount` (3/min) and
    `checkUsernameAvailable` (30/min); throws
    `resource-exhausted` above the cap.
  - **L-3**: `renameUsername` now deletes the old username claim
    *inside* the same Firestore transaction as the new claim
    write, so a crash between the two writes can't leave a
    stale entry.
  - **L-5**: All Cloud Logging UID interpolations now go through
    `hashUid(uid)` — first 8 hex chars of SHA-256 — so raw
    Firebase UIDs no longer sit in log indexes. Correlation
    still works; raw identifiers don't leak.
- **L-1 / L-2 / L-4 documented as accepted risks** in `CLAUDE.md`
  under a new "Security — known accepted risks" section. Future
  sessions should not re-flag them as bugs.

### Added

- **Elo visible in multiplayer side panels under each avatar.** Both
  your own current rating and the opponent's pre-match rating appear
  as a small pill right below the profile picture. Pulled from
  `cloudProfile.rating` and `pairing.opponentRating`.
- **GameOver shows rating before → after with coloured delta.** On
  finish of a ranked multiplayer match, the card displays
  `Rating 1024 → 1041 (+17)` — `+N` rendered green, `-N` red, `0`
  amber. Sourced from the new `watchMatch` subscription to
  `matches/{matchId}` which fires as soon as the `finalizeGame`
  Cloud Function commits the deltas.

### Changed

- Rating removed from the vs-AI side panel (was added in v54). Per
  spec, rating only shows when playing against another human.

### Fixed

- Player names in the multiplayer side panels were swapped.
  `pairing.player` is the user's own slot, but the previous ternary
  treated it as the opponent's, so each tab showed the opposite
  player's name under the avatar. The game logic was unaffected
  because click handlers and turn highlighting key off the
  authoritative `myNum` derived from `playerUids` in RTDB — only
  the displayed labels were wrong.

### Added

- **Phase E.2 — Elo rating + match history persistence.** New
  `finalizeGame` Cloud Function (RTDB trigger on
  `games/{id}/status` flipping to `'finished'`) computes Elo deltas
  for both players using their own per-player K-factor (placement
  table `50, 45, 40, 35, 30, 25, 20, 15, 10, 10` for the first 10
  ranked games, then steady-state `K = 32`). One Firestore
  transaction writes the new ratings into both `users/{uid}` docs,
  and a complete match record into `matches/{matchId}` — both
  players' UIDs/displayNames, ratings before+after with deltas,
  final scores, shape, time control, gameStartedAt/finishedAt and
  durationMs, finishedReason. Idempotent via an `eloFinalized` flag
  so re-triggered events are safe. Unranked matches still record
  the history but skip the rating update.
- **Profile popover now has a Multiplayer section.** Shows current
  rating with a `Provisional N/10` badge while
  `placementGamesPlayed < 10`, plus a live-updating last-5-matches
  list with opponent name, score, and ±rating delta per row.
- **Side panel shows your live rating in vs-AI games.** Replaces
  the placeholder `—` for the signed-in human player; the AI panel
  still reads `—`. Hot-seat panels stay `—` (the device is shared
  so showing the signed-in user's rating would be misleading).
- New client module `src/cloud/matchHistory.ts` exposing
  `watchRecentMatches(uid, callback, limit)` plus a
  `fromMyPerspective(match, myUid)` helper that derives the
  win/loss/draw and signed rating delta from either side of the
  record. A single Firestore composite index
  (`matches.playerUids array-contains, finishedAt DESC`) lets the
  query run as one read instead of two.

### Added

- **Resign + back-button confirmation in multiplayer games.** The
  topbar now has an explicit **Resign** button to the left of the
  rules `?`. Pressing it (or the back `‹` arrow) while a match is
  live opens a confirm overlay; confirming sends a new
  `{ kind: 'resign' }` wire-action that `validateMove` accepts —
  the opponent wins immediately (`finishedReason: 'resign'`, top
  of game's `state.finished` + `state.winner` written so the
  watching client renders GameOver). After the game has finished
  the back arrow just exits to the menu without the prompt.
- Multiplayer GameOver now has three buttons instead of the
  misleading single "Play again": **Menu** (main menu, releases
  session lock), **New game** (re-queues at the same time
  control without bouncing through the menu), **Lobby** (back to
  the time-control picker). Session lock stays claimed for the
  middle two so the same tab continues to own the MP flow.

### Changed

- **Rhombus is temporarily disabled** across vs-AI, hot-seat, and
  multiplayer menus and as a possible matchmade shape. Reason:
  open issues with that board's pending/scoring flow. Single
  source of truth is `BANNED_SHAPES` in `src/types.ts` plus the
  `SHAPES` pool in `functions/src/index.ts`. GameOver's
  next-shape ladder now treats rectangle as the final shape, so
  "DotDuel champion" triggers after beating L5 on Rectangle.

### Fixed

- **Clock running out / timeout claim now actually triggers the
  GameOver screen.** Both timeout paths in `validateMove` were
  setting top-level `status: 'finished' + winner` but never the
  embedded `state.finished` / `state.winner` that the multiplayer
  client checks to render GameOver. Server now writes both.

- **Phase D — multiplayer is playable end-to-end.** After matchmaking
  pairs two players, the new "Start playing →" button on the
  Opponent-found screen transitions both clients into a synced board
  driven by Realtime Database. Every move is validated server-side
  via the `validateMove` Cloud Function using the shared engine
  (`functions/src/engine/` is auto-copied from `src/` on every
  functions build, so client and server run the exact same scoring
  logic — no drift possible). Out-of-turn submissions and invalid
  moves are rejected at the server. Game-over screen appears when
  both boards reach the same finished state.
- **Multiplayer lobby + matchmaking** (Phase C). New Multiplayer card on
  the menu (enabled when signed in) opens a lobby with three time
  controls: Bullet (1 min/player), Blitz (3 min/player), Rapid
  (5 min/player). "Find ranked match" queues you and shows a waiting
  screen with an animated spinner + elapsed-seconds counter; an
  event-driven Cloud Function (`matchmake`, region `europe-west1`)
  fires on every queue write, scans for the closest-rating opponent in
  the same time-control bucket (range expands ~25 Elo/sec, capped at
  500), and pairs them via a Firestore transaction. Both clients
  auto-transition to a "Opponent found!" screen showing each player's
  displayName + rating. Actual board sync ships in Phase D.
- **Cloud Functions Gen 2 deployment infrastructure** — `functions/`
  directory with TypeScript, `firebase-admin`, `firebase-functions`,
  and a build/deploy pipeline wired through `firebase.json`.
- **Unique game name + rename** (Phase A.2). Forced UsernamePicker on
  first sign-in claims a `usernames/{lower}` doc atomically via
  Firestore transaction; rename available from Profile with debounced
  availability check (450 ms). On rename, local stats migrate from the
  old name's row to the new name's so W/D/L history follows the
  account.
- **Cloud profile + progression sync** (Phase B). `users/{uid}` doc
  stores displayName + email + rating + unlock progression. On
  sign-in, local and cloud unlocks max-merge so unlocks travel between
  devices; every recorded win fire-and-forget saves to cloud.
- **Profile popover** opens from the Welcome line in the menu. Shows
  account info (display name, email, sign-in method, verification
  status) and offline W/D/L stats for the current game name. Includes
  inline Rename and Sign out buttons.
- **Firebase Authentication** (Phase A). Google sign-in via popup +
  Email/Password registration with confirm-password and verification
  email that redirects back to the app. The Google provider forces
  the account-chooser via `prompt=select_account` so users with
  multiple accounts can switch freely.
- **Firestore security rules** for `users/{uid}` (owner-only),
  `usernames/{lower}` (auth read for availability, owner-only write),
  `matchmakingQueue/{uid}` (own user), `pairings/{uid}` (own user
  read, function write), `matches/{id}` (auth read, function write),
  `inviteCodes/{code}` (auth read, function write).
- **Firebase Analytics** (production builds only) wired up via
  `getAnalytics` in `src/firebase.ts`, gated on `import.meta.env.PROD`
  so dev sessions don't pollute metrics.
- `docs/multiplayer-roadmap.md` — living architecture doc covering the
  Firebase stack, Elo system (50→10 placement K then 32 steady-state),
  matchmaking, chess-clock model, cost model (~$0.40/mo at 2k
  games/day), and the six-phase rollout.

### Added

- **One multiplayer game session per user** across all signed-in
  devices. The first device to enter the multiplayer flow (queue,
  matchFound, or active game) writes a per-tab `sessionId` to
  `gameSessions/{uid}` in RTDB and arms an `onDisconnect` handler so
  the lock auto-releases if the browser closes. Other devices/tabs
  signed into the same account see the Multiplayer menu card switch
  to "Active on another device. End that game first." and become
  disabled. The lock is released on game-over, back-to-menu, or
  browser disconnect.

### Changed

- The multiplayer chess clock now starts only when BOTH clients have
  rendered the board (each writes `boardLoaded/{slot}=true` on
  mpgame mount; the renamed `startClockWhenBoardsLoaded` Cloud
  Function flips `turnStartedAt` when both flip true). Previously
  it started on "both Ready", which ate up a few hundred ms of the
  active player's budget before the board was visible.

### Added

- **Chess clocks** in multiplayer games. The lobby's time control
  (Bullet 1 min / Blitz 3 min / Rapid 5 min) is now real — each
  player has a per-turn countdown that drains while it's their move
  and pauses while it's the opponent's. The clock starts when both
  players are ready (a new `startClockWhenReady` Cloud Function picks
  up the ready transition and sets `turnStartedAt`). On every move,
  `validateMove` deducts the elapsed turn time from the current
  player's remaining; if remaining hits zero the function declares
  a timeout forfeit win for the opponent. The clock shows in the
  side-panel rating slot, glows green while running, pulses red
  under 10 seconds.
- Match-found screen now shows a 5-second countdown plus a **Ready!**
  button on each side. The game auto-starts when both players are
  ready *or* when the countdown expires. Ready state syncs in real
  time via the RTDB game node so both players see the other's
  ready/not-ready chip.

### Fixed

- **Clock running out now actually ends the game.** Previously the
  timeout-forfeit logic in `validateMove` only fired when *someone*
  wrote to `pendingMove`, so an idle player past 0:00 left the game
  stuck. Both clients now schedule a `setTimeout` that fires a
  special `{ kind: 'timeout' }` pendingMove at the exact moment the
  active clock will hit zero. The server verifies the clock is
  genuinely expired before forfeiting, so spurious or stale claims
  are rejected. Either player can submit the claim.
- Multiplayer game screen would sometimes stay on the "Connecting to
  match…" loading guard during the matchFound → mpgame transition.
  Added a defensive 2-second timer that bounces the `watchGame`
  subscription if `onlineGame` is still null after entering mpgame,
  triggering a fresh RTDB read. Refresh used to be the only
  workaround.
- Multiplayer game screen rendered as a blank/black page on first
  load. Firebase RTDB strips empty objects and arrays on write, so
  the freshly-created game state's `colored: {}`, `completed: []`,
  and `pending: []` came back as `undefined` and the Board crashed
  trying to index into them. State is now normalized at the RTDB
  boundary in both the client (`watchGame`) and the server
  (`validateMove`).

### Changed

- Matchmaking waiting screen: "Cancel search" is now a glass-pill
  button centered inside the matchmaking card directly under the
  status line, instead of a small text link floating below the card.
- The menu welcome line is now integrated into the subtitle when
  signed in ("Welcome, *gameName* — take turns coloring dots…") and
  followed by small glass-pill Profile + Sign out buttons. Signed-out
  users see a Sign in CTA pill instead.
- Vs-AI difficulty selection now starts the game directly when signed
  in — the "Who's playing?" name screen is skipped because the cloud
  game name is the only valid input.
- Name input fields in Vs-AI / Hot-seat / Settings lock to the cloud
  game name when signed in with a hint pointing to Profile for
  renames.
- Side panel and `recordGameResult` use the cloud game name when
  signed in, falling back to `Settings.playerName` when signed out.
- Version badge moved from a menu subtitle to the footer alongside
  Rules / Settings, now read from a single `src/version.ts` constant
  used by both the footer and the `main.tsx` console banner.
- "Choose mode" menu header removed — the mode grid is self-evident
  with the auth row sitting directly above it.
- (Earlier in the cycle, pre-Phase A) Mobile-optimised game layout:
  on phone-sized viewports the two player panels stack as compact
  horizontal cards above the board so the board uses the full
  viewport width.
- (Earlier) Mobile-optimised menu: mode cards fit on a single line in
  landscape; narrow portrait stacks them as a single column.
- (Earlier) Vite build sets `base: '/DotDuel/'` for GitHub Pages.
- (Earlier) Hint ring is fully static — no animation.
- (Earlier) Topbar reserves vertical space for the "lines to claim"
  badge instead of growing when it appears.
- (Earlier) Mobile AI thinking indicator is absolutely positioned
  inside the side card so name/score don't reflow.

### Added (earlier in the cycle, pre-Phase A)

- GitHub Pages deploy workflow (`.github/workflows/deploy.yml`).
- Rankings popover from the main menu with per-player stats and
  head-to-head records.
- Delete-profile action in Rankings, gated by a confirmation dialog.
- Square-board stress simulation: `npm run simulate:square`.

## [0.1.0] - 2026-05-20

Initial public commit.

### Added

- Two-player dot-coloring strategy game on four boards: triangle (36 dots),
  square 7x7 (49), rectangle 7x9 (63), rhombus (36).
- "Biggest-only + pending claims" scoring rule (Variant F) — completing
  multiple lines on one move scores only the longest; the rest become
  pending and can be claimed by either player on a later turn.
- 5-tier AI (L1 Beginner -> L5 Impossible) with distinct robot avatars
  and a 450 ms move delay.
- Hot-seat and vs-AI game modes; cross-shape unlock ladder driven by
  vs-AI wins, stored in localStorage.
- Glassmorphism UI on a dark green vignette: 3D glass-orb dots,
  two-line crossline strikes, side player panels, slim top bar.
- Rules popover, settings, first-time tutorial, game-over screen with
  unlock banner.
- Headless simulation scripts (`npm run simulate`, `simulate:l4`,
  `simulate:f`, `simulate:tri8`) for AI balance research.
