'use client';

import { useEffect, useState } from 'react';
import { Board } from '@/components/Board';
import { useMessages } from '@/components/I18nProvider';
import { PauseIcon, PlayIcon } from '@/components/icons';
import type { Board as BoardType, Direction } from '@/lib/game/board';
import { format } from '@/lib/i18n/format';

interface DemoFrame {
  board: BoardType;
  /** The move the solver would suggest for this position (shown on the badge). */
  direction: Direction;
}

const GLYPH: Record<Direction, string> = { up: '↑', down: '↓', left: '←', right: '→' };

/**
 * A short scripted opening (moves + spawns follow real 2048 rules), hard-coded
 * as data so the demo can never throw. Each frame shows a position and the
 * swipe the solver picks; the loop restarts after the last frame.
 */
const FRAMES: DemoFrame[] = [
  { board: [[2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [2, 0, 0, 0]], direction: 'up' },
  { board: [[4, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 2, 0]], direction: 'left' },
  { board: [[4, 0, 0, 0], [0, 0, 0, 2], [0, 0, 0, 0], [2, 0, 0, 0]], direction: 'up' },
  { board: [[4, 0, 0, 2], [2, 0, 0, 0], [0, 4, 0, 0], [0, 0, 0, 0]], direction: 'left' },
  { board: [[4, 2, 0, 0], [2, 0, 0, 0], [4, 0, 0, 0], [0, 2, 0, 0]], direction: 'up' },
  { board: [[4, 4, 0, 0], [2, 0, 0, 0], [4, 0, 0, 0], [0, 0, 0, 2]], direction: 'left' },
  { board: [[8, 0, 0, 0], [2, 0, 0, 0], [4, 0, 4, 0], [2, 0, 0, 0]], direction: 'left' },
  { board: [[8, 0, 0, 0], [2, 2, 0, 0], [8, 0, 0, 0], [2, 0, 0, 0]], direction: 'up' },
];

const FRAME_MS = 2800;

/**
 * Auto-playing board for the landing hero, framed and labelled "Demo" so it
 * isn't mistaken for the real board. The pause button stops it (WCAG 2.2.2);
 * with reduced motion it starts paused.
 */
export function LandingDemo() {
  const t = useMessages();
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const { board, direction } = FRAMES[frame];
  const toggleLabel = paused ? t.demo.play : t.demo.pause;

  return (
    <div className="demo">
      <span className="demo__label">{t.demo.label}</span>
      <button
        type="button"
        className="demo__pause"
        onClick={() => setPaused((p) => !p)}
        aria-label={toggleLabel}
        title={toggleLabel}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
      <div className="demo__content" aria-hidden="true">
        <span className="demo__badge">
          <span className="demo__glyph">{GLYPH[direction]}</span>{' '}
          <span className="demo__text">{format(t.demo.swipe, { direction: t.directions[direction] })}</span>
        </span>
        {/* key remounts the board each frame so the tick animation replays */}
        <div className="demo__board" key={frame}>
          <Board board={board} variant="small" />
        </div>
      </div>
    </div>
  );
}
