
import React from 'react';
import {
  Brain,
  Sparkles
} from 'lucide-react';

export function HeroSection() {
  return (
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
  );
}

export function HowToPanel({ onClose }) {
  return (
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
        onClick={onClose}
        aria-label="Close instructions"
      >
        ×
      </button>
    </section>
  );
}

export function BottomNote() {
  return (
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
  );
}

export function GameFooter() {
  return (
    <footer>
      Powered by <span>Codyza</span>
    </footer>
  );
}
