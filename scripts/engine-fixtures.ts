// Engine parity fixtures: plays seeded random games with the TypeScript engine
// (src/game.ts — the same code the Edge Functions run, copied by
// copy-engine-supabase.cjs) and records every step. The Godot game replays
// them in godot/tests/engine_parity.gd; any difference = the two engines
// disagree on the rules. Regenerate after a rules change:
//   npx tsx scripts/engine-fixtures.ts
import { writeFileSync } from 'node:fs';
import { applyAction, availableActions, createGame } from '../src/game';
import { getBoard } from '../src/geometry';
import type { GameAction, ShapeId } from '../src/types';

const SHAPES: ShapeId[] = ['triangle', 'square', 'rectangle'];
const GAMES_PER_SHAPE = 20;

let seed = 20261213;
function rand(): number {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2 ** 32;
}

const out: Record<string, unknown> = { boards: {}, games: [] };
for (const shape of SHAPES) {
  const b = getBoard(shape);
  (out.boards as Record<string, unknown>)[shape] = {
    dots: b.dots.length,
    lines: Object.fromEntries(b.lines.map((l) => [l.id, l.dotIds])),
  };
  for (let g = 0; g < GAMES_PER_SHAPE; g++) {
    let s = createGame(shape, 'ai', 3);
    const steps: unknown[] = [];
    // Some games claim pending lines eagerly, some only when forced.
    const claimBias = g % 3 === 0 ? 0.0 : g % 3 === 1 ? 0.35 : 0.8;
    while (!s.finished) {
      const acts = availableActions(s, b);
      const claims = acts.filter((a) => a.kind === 'claim');
      const dots = acts.filter((a) => a.kind === 'dot');
      const pool = claims.length > 0 && (dots.length === 0 || rand() < claimBias) ? claims : dots;
      const a: GameAction = pool[Math.floor(rand() * pool.length)];
      s = applyAction(s, a);
      steps.push({
        a: a.kind === 'dot' ? a.dotId : a.lineId,
        scores: [s.scores[1], s.scores[2]],
        pending: [...s.pending].sort(),
        current: s.current,
        finished: s.finished,
        winner: s.winner === 'draw' ? 3 : (s.winner ?? 0),
      });
    }
    (out.games as unknown[]).push({ shape, steps });
  }
}
writeFileSync(new URL('../godot/tests/engine_fixtures.json', import.meta.url), JSON.stringify(out));
console.log(`engine-fixtures: ${(out.games as unknown[]).length} games -> godot/tests/engine_fixtures.json`);
