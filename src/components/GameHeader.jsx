
import React from 'react';
import {
  Brain,
  CircleHelp,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function GameHeader({
  soundOn,
  setSoundOn,
  setShowHowTo
}) {
  return (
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
          onClick={() => setShowHowTo(value => !value)}
          aria-label="How to play"
          title="How to play"
        >
          <CircleHelp size={19} />
        </button>

        <button
          className="icon-button"
          onClick={() => setSoundOn(value => !value)}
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
  );
}
