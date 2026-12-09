
import React from 'react';
import {
  Zap,
  Target,
  Trophy
} from 'lucide-react';

export default function GameStats({
  level,
  longest,
  personalBest,
  mistakes
}) {
  return (
    <aside className="stats-column">

      <div className="stat-card level-card">
        <div className="stat-icon purple">
          <Zap size={17} />
        </div>

        <span className="stat-label">CURRENT LEVEL</span>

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

        <span className="stat-label">LONGEST THIS RUN</span>

        <strong>{longest}</strong>

        <span className="stat-note">
          Steps completed
        </span>
      </div>

      <div className="stat-card">
        <div className="stat-icon coral">
          <Trophy size={17} />
        </div>

        <span className="stat-label">PERSONAL BEST</span>

        <strong>{personalBest}</strong>

        <span className="stat-note">
          Saved on this device
        </span>
      </div>

      <div className="stat-card compact-stat">
        <span className="stat-label">MISTAKES</span>

        <strong>{mistakes}</strong>
      </div>

    </aside>
  );
}
