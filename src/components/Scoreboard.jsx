import React from 'react';
import { useViewport } from './hooks/useViewport';

const JAVANESE_DECO = "ꦲꦤꦕꦫꦏ";

export default function Scoreboard({ scoreA, scoreB, timeLeft, winningScore, activeTeam }) {
  const { isMobile, isTablet } = useViewport();
  const isLow = timeLeft <= 5;
  const isUrgent = timeLeft <= 3;
  const compact = isMobile;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'linear-gradient(180deg, #2d1200 0%, #1a0900 100%)',
      borderBottom: '3px solid #8b5e00',
      padding: compact ? '0 8px' : isTablet ? '0 10px' : '0 12px',
      height: 'var(--scoreboard-h)',
      minHeight: 'var(--scoreboard-h)',
      position: 'relative',
      boxShadow: '0 4px 20px rgba(0,0,0,0.8)',
      flexShrink: 0,
    }}>
      {/* Decorative top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: 'linear-gradient(90deg, transparent, #ffd700, #ff6600, #ffd700, transparent)'
      }}/>

      {/* TIM A */}
      <TeamPanel
        name={compact ? 'TIM A' : 'TIM A (MERAH)'}
        score={scoreA}
        side="left"
        color="#c0392b"
        glowColor="#ff4444"
        isActive={activeTeam === 'A'}
        winningScore={winningScore}
        icon={<LionIcon compact={compact} />}
        iconSide="left"
        compact={compact}
        isTablet={isTablet}
      />

      {/* CENTER TIMER */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1px',
        minWidth: compact ? '80px' : isTablet ? '120px' : '160px',
        flexShrink: 0,
      }}>
        {!compact && (
          <div style={{
            fontSize: 'var(--fs-xs)',
            color: '#c8a45a',
            letterSpacing: compact ? '1px' : '3px',
            fontFamily: 'Rajdhani',
            fontWeight: 600,
          }}>WAKTU TERSISA</div>
        )}
        <div style={{
          background: 'radial-gradient(ellipse at center, #1a0800 0%, #0d0400 100%)',
          border: '2px solid #8b6914',
          borderRadius: '6px',
          padding: compact ? '2px 10px' : isTablet ? '3px 16px' : '4px 24px',
          position: 'relative',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8), 0 0 15px rgba(255,140,0,0.3)',
        }}>
          {/* Deco corners */}
          {['topleft','topright','bottomleft','bottomright'].map((pos,i) => (
            <div key={i} style={{
              position:'absolute',
              width: compact ? '5px' : '8px',
              height: compact ? '5px' : '8px',
              borderTop: ['topleft','topright'].includes(pos) ? '2px solid #ffd700' : 'none',
              borderBottom: ['bottomleft','bottomright'].includes(pos) ? '2px solid #ffd700' : 'none',
              borderLeft: ['topleft','bottomleft'].includes(pos) ? '2px solid #ffd700' : 'none',
              borderRight: ['topright','bottomright'].includes(pos) ? '2px solid #ffd700' : 'none',
              top: pos.includes('top') ? '2px' : 'auto',
              bottom: pos.includes('bottom') ? '2px' : 'auto',
              left: pos.includes('left') ? '2px' : 'auto',
              right: pos.includes('right') ? '2px' : 'auto',
            }}/>
          ))}
          <div style={{
            fontFamily: 'Courier New, monospace',
            fontSize: 'var(--fs-timer)',
            fontWeight: 'bold',
            color: isUrgent ? '#ff2200' : isLow ? '#ff8800' : '#ffd700',
            textShadow: `0 0 15px ${isUrgent ? '#ff2200' : '#ffa500'}, 0 0 30px ${isUrgent ? '#ff0000' : '#ff6600'}`,
            lineHeight: 1,
            animation: isUrgent ? 'timerBlink 0.5s infinite' : isLow ? 'timerBlink 1s infinite' : 'none',
            minWidth: compact ? '40px' : '60px',
            textAlign: 'center',
          }}>
            {String(timeLeft).padStart(2, '0')}
          </div>
        </div>
        {!compact && (
          <div style={{
            fontSize: 'var(--fs-xs)',
            color: '#c8a45a',
            letterSpacing: '3px',
            fontFamily: 'Rajdhani',
            fontWeight: 600,
          }}>DETIK</div>
        )}
        {!compact && !isTablet && (
          <div style={{
            fontSize: 'var(--fs-xs)',
            color: '#8b6914',
            letterSpacing: '2px',
            fontFamily: 'serif',
            opacity: 0.7,
          }}>{JAVANESE_DECO}</div>
        )}
      </div>

      {/* TIM B */}
      <TeamPanel
        name={compact ? 'TIM B' : 'TIM B (BIRU)'}
        score={scoreB}
        side="right"
        color="#2471a3"
        glowColor="#4488ff"
        isActive={activeTeam === 'B'}
        winningScore={winningScore}
        icon={<EagleIcon compact={compact} />}
        iconSide="right"
        compact={compact}
        isTablet={isTablet}
      />
    </div>
  );
}

function TeamPanel({ name, score, side, color, glowColor, isActive, winningScore, icon, iconSide, compact, isTablet }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: compact ? '6px' : 'var(--gap-sm)',
      flexDirection: iconSide === 'right' ? 'row-reverse' : 'row',
      minWidth: compact ? '90px' : isTablet ? '150px' : '200px',
      flex: compact ? '0 0 auto' : 1,
    }}>
      {/* Icon circle */}
      <div style={{
        width: 'var(--icon-sm)',
        height: 'var(--icon-sm)',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}99 0%, ${color}44 100%)`,
        border: `${compact ? 2 : 3}px solid ${isActive ? glowColor : color}`,
        display: compact ? 'none' : 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isActive ? `0 0 20px ${glowColor}, 0 0 40px ${glowColor}44` : `0 0 10px ${color}44`,
        flexShrink: 0,
        transition: 'all 0.3s ease',
      }}>
        {icon}
      </div>

      {/* Score block */}
      <div style={{
        background: `linear-gradient(135deg, ${color}cc, ${color}88)`,
        border: `2px solid ${isActive ? glowColor : color}`,
        borderRadius: 'var(--radius-sm)',
        padding: compact ? '3px 8px' : isTablet ? '4px 12px' : '6px 16px',
        textAlign: iconSide === 'right' ? 'right' : 'left',
        boxShadow: isActive ? `0 0 15px ${glowColor}88` : 'none',
        transition: 'all 0.3s ease',
        minWidth: compact ? '68px' : undefined,
      }}>
        <div style={{
          fontFamily: 'Rajdhani', fontWeight: 700,
          fontSize: 'var(--fs-xs)',
          color: '#fff',
          letterSpacing: '0.5px',
          whiteSpace: 'nowrap',
        }}>{name}</div>
        <div style={{
          fontFamily: 'Courier New, monospace',
          fontSize: 'var(--fs-score)',
          fontWeight: 900,
          color: '#fff',
          textShadow: `0 0 10px ${glowColor}`,
          lineHeight: 1,
        }}>{score}</div>
        <div style={{
          fontSize: 'var(--fs-xs)',
          color: 'rgba(255,255,255,0.6)',
          fontFamily: 'Rajdhani',
          fontWeight: 500,
        }}>TARGET: {winningScore}</div>
      </div>
    </div>
  );
}

function LionIcon({ compact }) {
  const size = compact ? 28 : 44;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <circle cx="32" cy="32" r="28" fill="#c0392b" opacity="0.3"/>
      <text x="32" y="46" textAnchor="middle" fontSize="36">🦁</text>
    </svg>
  );
}

function EagleIcon({ compact }) {
  const size = compact ? 28 : 44;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <circle cx="32" cy="32" r="28" fill="#2471a3" opacity="0.3"/>
      <text x="32" y="46" textAnchor="middle" fontSize="36">🦅</text>
    </svg>
  );
}
