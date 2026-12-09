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

import GameHeader from './components/GameHeader';
import GameStats from './components/GameStats';
import GameBoard from './components/GameBoard';

import {
  HeroSection,
  HowToPanel,
  BottomNote,
  GameFooter
} from './components/GameInfo';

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
    <GameHeader
      soundOn={soundOn}
      setSoundOn={setSoundOn}
      setShowHowTo={setShowHowTo}
    />

    {/* HERO */}
    <HeroSection />

    {/* HOW TO PLAY */}
    {showHowTo && (
      <HowToPanel
        onClose={() => setShowHowTo(false)}
      />
    )}

    {/* GAME LAYOUT */}
    <section
      className="game-layout"
      aria-label="SequenceMind game"
    >

      {/* STATISTICS */}
      <GameStats
        level={level}
        longest={longest}
        personalBest={personalBest}
        mistakes={mistakes}
      />

      {/* MAIN GAME */}
      <GameBoard
        phase={phase}
        message={message}
        activeTile={activeTile}
        playerIndex={playerIndex}
        sequence={sequence}
        progress={progress}
        soundOn={soundOn}
        handleTile={handleTile}
        startGame={startGame}
      />

    </section>

    {/* BOTTOM NOTE */}
    <BottomNote />

    {/* FOOTER */}
    <GameFooter />

  </main>
);

}
