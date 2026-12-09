
import React, {
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react';

import {
  TILE_COUNT,
  createNextSequence,
  isCorrectSelection,
  calculateProgress,
  readPersonalBest,
  savePersonalBest,
  wait
} from './utils/gameUtils';

import {
  Brain,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  Trophy,
  Zap,
  Target,
  Keyboard,
  Sparkles,
  CircleHelp
} from 'lucide-react';

export default function App() {
  // Game states
  const [sequence, setSequence] = useState([]);
  const [activeTile, setActiveTile] = useState(null);
  const [playerIndex, setPlayerIndex] = useState(0);

  // Statistics
  const [level, setLevel] = useState(0);
  const [longest, setLongest] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  // Persistent personal best
  const [personalBest, setPersonalBest] = useState(
    () => readPersonalBest()
  );

  // Interface states
  const [phase, setPhase] = useState('ready');
  const [soundOn, setSoundOn] = useState(true);
  const [message, setMessage] = useState('Ready when you are.');
  const [showHowTo, setShowHowTo] = useState(false);

  // References
  const runId = useRef(0);
  const audioRef = useRef(null);
  const roundTimer = useRef(null);

  // ----------------------------------
  // SOUND EFFECTS
  // ----------------------------------

  const playTone = useCallback((tile, duration = 150) => {
    if (!soundOn) return;

    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      if (!audioRef.current) {
        audioRef.current = new AudioContextClass();
      }

      const ctx = audioRef.current;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.value = 260 + tile * 58;

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      gain.gain.exponentialRampToValueAtTime(
        0.12,
        ctx.currentTime + 0.015
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + duration / 1000
      );

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();

      oscillator.stop(
        ctx.currentTime + duration / 1000 + 0.02
      );

    } catch {
      // Sound is optional. Gameplay works without audio.
    }
  }, [soundOn]);

  // ----------------------------------
  // SEQUENCE PLAYBACK
  // ----------------------------------

  const flashSequence = useCallback(async (items, id) => {
    setPhase('showing');
    setMessage('Watch the pattern carefully…');

    await wait(550);

    for (const tile of items) {
      if (runId.current !== id) return;

      setActiveTile(tile);
      playTone(tile, 230);

      await wait(420);

      if (runId.current !== id) return;

      setActiveTile(null);

      await wait(210);
    }

    if (runId.current !== id) return;

    setPlayerIndex(0);
    setPhase('input');
    setMessage('Your turn. Repeat the pattern.');

  }, [playTone]);

  // ----------------------------------
  // START A NEW ROUND
  // ----------------------------------

  const beginRound = useCallback(async (previous = []) => {
    const id = ++runId.current;

    const nextSequence = createNextSequence(previous);

    setSequence(nextSequence);
    setActiveTile(null);
    setPlayerIndex(0);
    setLevel(nextSequence.length);

    await flashSequence(nextSequence, id);

  }, [flashSequence]);

  // ----------------------------------
  // RESTART GAME
  // ----------------------------------

  const startGame = useCallback(() => {
    // Cancel any pending round.
    runId.current += 1;

    if (roundTimer.current) {
      clearTimeout(roundTimer.current);
      roundTimer.current = null;
    }

    setMistakes(0);
    setLongest(0);
    setSequence([]);
    setLevel(0);
    setPlayerIndex(0);
    setActiveTile(null);

    setMessage('Get ready…');

    beginRound([]);

  }, [beginRound]);

  // ----------------------------------
  // GAME OVER
  // ----------------------------------

  const finishGame = useCallback(() => {
    runId.current += 1;

    if (roundTimer.current) {
      clearTimeout(roundTimer.current);
      roundTimer.current = null;
    }

    setActiveTile(null);
    setPhase('over');

    setMistakes((current) => current + 1);

    setMessage(
      'That pattern got you. Ready for another try?'
    );

  }, []);

  // ----------------------------------
  // HANDLE PLAYER INPUT
  // ----------------------------------

  const handleTile = useCallback((tile) => {
    // Prevent input outside the player's turn.
    if (phase !== 'input') return;

    // Validate the selected tile.
    if (!isCorrectSelection(sequence, playerIndex, tile)) {
      finishGame();
      return;
    }

    playTone(tile, 110);

    const nextIndex = playerIndex + 1;

    setPlayerIndex(nextIndex);

    // The player completed the entire sequence.
    if (nextIndex === sequence.length) {
      const completed = sequence.length;

      // Update longest sequence in this run.
      setLongest((current) =>
        Math.max(current, completed)
      );

      // Update and persist personal best.
      setPersonalBest((current) =>
        savePersonalBest(current, completed)
      );

      setPhase('success');
      setMessage('Perfect! One more step…');

      const currentSequence = [...sequence];
      const id = runId.current;

      roundTimer.current = setTimeout(() => {
        if (runId.current === id) {
          beginRound(currentSequence);
        }
      }, 850);
    }

  }, [
    phase,
    sequence,
    playerIndex,
    finishGame,
    playTone,
    beginRound
  ]);

  // ----------------------------------
  // KEYBOARD CONTROLS
  // ----------------------------------

  useEffect(() => {
    const onKeyDown = (event) => {
      if (
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      if (event.key.toLowerCase() === 'r') {
        if (phase === 'over' || phase === 'ready') {
          startGame();
        }

        return;
      }

      if (/^[1-9]$/.test(event.key)) {
        handleTile(Number(event.key) - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };

  }, [handleTile, phase, startGame]);

  // ----------------------------------
  // CLEANUP
  // ----------------------------------

  useEffect(() => {
    return () => {
      runId.current += 1;

      if (roundTimer.current) {
        clearTimeout(roundTimer.current);
      }

      if (audioRef.current) {
        audioRef.current.close();
      }
    };
  }, []);

  // ----------------------------------
  // DERIVED GAME VALUES
  // ----------------------------------

  const progress = calculateProgress(
    playerIndex,
    sequence.length
  );

  // ----------------------------------
  // USER INTERFACE
  // ----------------------------------

  return (
    <main className="app-shell">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* HEADER */}

      <header className="topbar">

        <a
          className="brand"
          href="#top"
          aria-label="SequenceMind home"
        >
          <span className="brand-mark">
            <Brain size={22} strokeWidth={2.2} />
          </span>

          <span>
            sequence<span className="brand-accent">mind</span>
          </span>
        </a>

        <div className="header-actions">

          <button
            className="icon-button"
            onClick={() => setShowHowTo((value) => !value)}
            aria-label="How to play"
            title="How to play"
          >
            <CircleHelp size={19} />
          </button>

          <button
            className="icon-button"
            onClick={() => setSoundOn((value) => !value)}
            aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
            title={soundOn ? 'Mute sound' : 'Enable sound'}
          >
            {soundOn
              ? <Volume2 size={19} />
              : <VolumeX size={19} />
            }
          </button>

        </div>
      </header>

      {/* HERO */}

      <section className="hero" id="top">

        <div className="eyebrow">
          <Sparkles size={14} />
          FOCUS. REMEMBER. REPEAT.
        </div>

        <h1>
          Remember the <span>pattern.</span>
        </h1>

        <p className="hero-copy">
          A little challenge for your memory. Watch the sequence,
          find your rhythm, and see how far you can go.
        </p>

      </section>

      {/* HOW TO PLAY */}

      {showHowTo && (
        <section className="howto-panel">

          <div>
            <strong>How to play</strong>

            <p>
              Watch the tiles light up, then repeat the same order.
              Each successful round adds one new tile.
              One incorrect tap ends the run.
            </p>

            <small>
              Keyboard: press 1–9 to select the matching tile.
            </small>
          </div>

          <button
            onClick={() => setShowHowTo(false)}
            aria-label="Close instructions"
          >
            ×
          </button>

        </section>
      )}

      {/* GAME LAYOUT */}

      <section
        className="game-layout"
        aria-label="SequenceMind game"
      >

        {/* STATISTICS */}

        <aside className="stats-column">

          <div className="stat-card level-card">

            <div className="stat-icon purple">
              <Zap size={17} />
            </div>

            <span className="stat-label">
              CURRENT LEVEL
            </span>

            <strong>{level || '—'}</strong>

            <span className="stat-note">
              {level
                ? 'Keep the streak going'
                : 'Your run starts here'
              }
            </span>

          </div>

          <div className="stat-card">

            <div className="stat-icon mint">
              <Target size={17} />
            </div>

            <span className="stat-label">
              LONGEST THIS RUN
            </span>

            <strong>{longest}</strong>

            <span className="stat-note">
              Steps completed
            </span>

          </div>

          <div className="stat-card">

            <div className="stat-icon coral">
              <Trophy size={17} />
            </div>

            <span className="stat-label">
              PERSONAL BEST
            </span>

            <strong>{personalBest}</strong>

            <span className="stat-note">
              Saved on this device
            </span>

          </div>

          <div className="stat-card compact-stat">

            <span className="stat-label">
              MISTAKES
            </span>

            <strong>{mistakes}</strong>

          </div>

        </aside>

        {/* MAIN GAME CARD */}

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

              {phase === 'ready'
                ? 'READY'
                : phase === 'showing'
                  ? 'WATCH'
                  : phase === 'input'
                    ? 'YOUR TURN'
                    : phase === 'success'
                      ? 'NICE WORK'
                      : 'ROUND OVER'
              }
            </span>

          </div>

          {/* STATUS MESSAGE */}

          <div className="status-line" aria-live="polite">
            <span className="status-dot" />
            {message}
          </div>

          {/* MEMORY TILES */}

          <div
            className="tile-grid"
            role="group"
            aria-label="Nine memory tiles"
          >

            {Array.from(
              { length: TILE_COUNT },
              (_, index) => {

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
              }
            )}

          </div>

          {/* PROGRESS */}

          <div className="progress-wrap">

            <div className="progress-meta">

              <span>SEQUENCE PROGRESS</span>

              <span>
                {phase === 'input'
                  ? `${playerIndex} / ${sequence.length}`
                  : phase === 'success'
                    ? `${sequence.length} / ${sequence.length}`
                    : phase === 'showing'
                      ? 'MEMORIZE'
                      : '—'
                }
              </span>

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

          {/* GAME BUTTONS */}

          {phase === 'ready' || phase === 'over' ? (

            <button
              className="primary-button"
              onClick={startGame}
            >
              <Play size={17} fill="currentColor" />

              {phase === 'over'
                ? 'Play again'
                : 'Start game'
              }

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

          {/* KEYBOARD HINT */}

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

      </section>

      {/* BOTTOM NOTE */}

      <section className="bottom-note">

        <div className="note-icon">
          <Brain size={18} />
        </div>

        <p>
          <strong>Small steps. Sharper focus.</strong>
          <br />
          There’s no timer and no pressure.
          Play at your own pace.
        </p>

      </section>

      {/* FOOTER */}

      <footer>
        Powered by <span>Codyza</span>
      </footer>

    </main>
  );
}
