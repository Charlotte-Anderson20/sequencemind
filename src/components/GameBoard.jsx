
import React from 'react';
import {
  Play,
  RotateCcw,
  Keyboard
} from 'lucide-react';

import { TILE_COUNT } from '../utils/gameUtils';

export default function GameBoard({
  phase,
  message,
  activeTile,
  playerIndex,
  sequence,
  progress,
  soundOn,
  handleTile,
  startGame
}) {
  const phaseLabel = {
    ready: 'READY',
    showing: 'WATCH',
    input: 'YOUR TURN',
    success: 'NICE WORK',
    over: 'ROUND OVER'
  };

  const progressLabel =
    phase === 'input'
      ? `${playerIndex} / ${sequence.length}`
      : phase === 'success'
        ? `${sequence.length} / ${sequence.length}`
        : phase === 'showing'
          ? 'MEMORIZE'
          : '—';

  return (
    <section className="game-card">

      <div className="game-card-top">
        <div>
          <span className="section-kicker">
            THE MEMORY GRID
          </span>

          <h2>Watch & repeat</h2>
        </div>

        <span className={`phase-pill ${phase}`}>
          <i />
          {phaseLabel[phase]}
        </span>
      </div>

      <div className="status-line" aria-live="polite">
        <span className="status-dot" />
        {message}
      </div>

      <div
        className="tile-grid"
        role="group"
        aria-label="Nine memory tiles"
      >
        {Array.from({ length: TILE_COUNT }, (_, index) => {
          const lit = activeTile === index;

          return (
            <button
              key={index}
              className={
                `memory-tile tile-${index + 1}` +
                (lit ? ' active' : '')
              }
              onClick={() => handleTile(index)}
              disabled={phase !== 'input'}
              aria-label={`Tile ${index + 1}`}
              aria-pressed={lit}
            >
              <span className="tile-number">
                {index + 1}
              </span>

              <span className="tile-glow" />
            </button>
          );
        })}
      </div>

      <div className="progress-wrap">
        <div className="progress-meta">
          <span>SEQUENCE PROGRESS</span>
          <span>{progressLabel}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${
                phase === 'success' ? 100 : progress
              }%`
            }}
          />
        </div>
      </div>

      {phase === 'ready' || phase === 'over' ? (
        <button
          className="primary-button"
          onClick={startGame}
        >
          <Play size={17} fill="currentColor" />
          {phase === 'over' ? 'Play again' : 'Start game'}
        </button>
      ) : (
        <button
          className="secondary-button"
          onClick={startGame}
        >
          <RotateCcw size={15} />
          Restart game
        </button>
      )}

      <div className="keyboard-hint">
        <Keyboard size={14} />

        <span>
          Use keys <b>1–9</b> or tap a tile
        </span>

        <span className="hint-separator">·</span>

        <span>
          Sound {soundOn ? 'on' : 'off'}
        </span>
      </div>

    </section>
  );
}
