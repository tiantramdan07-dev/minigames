import React from 'react';

const JAVANESE_DECO = "ꦲꦤꦕꦫꦏ";

export default function Scoreboard({ scoreA, scoreB, timeLeft, winningScore, activeTeam }) {
  const isLow = timeLeft <= 5;
  const isUrgent = timeLeft <= 3;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'linear-gradient(180deg, #2d1200 0%, #1a0900 100%)',
      borderBottom: '3px solid #8b5e00',
      padding: '0 12px',
      height: '90px',
      position: 'relative',
      boxShadow: '0 4px 20px rgba(0,0,0,0.8)',
    }}>
      {/* Decorative top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: 'linear-gradient(90deg, transparent, #ffd700, #ff6600, #ffd700, transparent)'
      }}/>

      {/* TIM A */}
      <TeamPanel
        name="TIM A (MERAH)"
        score={scoreA}
        side="left"
        color="#c0392b"
        glowColor="#ff4444"
        isActive={activeTeam === 'A'}
        winningScore={winningScore}
        icon={<LionIcon />}
        iconSide="left"
      />

      {/* CENTER TIMER */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2px',
        minWidth: '180px',
      }}>
        <div style={{
          fontSize: '10px',
          color: '#c8a45a',
          letterSpacing: '3px',
          fontFamily: 'Rajdhani',
          fontWeight: 600,
        }}>WAKTU TERSISA</div>
        <div style={{
          background: 'radial-gradient(ellipse at center, #1a0800 0%, #0d0400 100%)',
          border: '2px solid #8b6914',
          borderRadius: '8px',
          padding: '4px 24px',
          position: 'relative',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8), 0 0 15px rgba(255,140,0,0.3)',
        }}>
          {/* Deco corners */}
          {['topleft','topright','bottomleft','bottomright'].map((pos,i) => (
            <div key={i} style={{
              position:'absolute',
              width:'8px', height:'8px',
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
            fontSize: '42px',
            fontWeight: 'bold',
            color: isUrgent ? '#ff2200' : isLow ? '#ff8800' : '#ffd700',
            textShadow: `0 0 15px ${isUrgent ? '#ff2200' : '#ffa500'}, 0 0 30px ${isUrgent ? '#ff0000' : '#ff6600'}`,
            lineHeight: 1,
            animation: isUrgent ? 'timerBlink 0.5s infinite' : isLow ? 'timerBlink 1s infinite' : 'none',
            minWidth: '60px',
            textAlign: 'center',
          }}>
            {String(timeLeft).padStart(2, '0')}
          </div>
        </div>
        <div style={{
          fontSize: '10px',
          color: '#c8a45a',
          letterSpacing: '3px',
          fontFamily: 'Rajdhani',
          fontWeight: 600,
        }}>DETIK</div>
        {/* Javanese deco */}
        <div style={{
          fontSize: '10px',
          color: '#8b6914',
          letterSpacing: '2px',
          fontFamily: 'serif',
          opacity: 0.7,
        }}>{JAVANESE_DECO}</div>
      </div>

      {/* TIM B */}
      <TeamPanel
        name="TIM B (BIRU)"
        score={scoreB}
        side="right"
        color="#2471a3"
        glowColor="#4488ff"
        isActive={activeTeam === 'B'}
        winningScore={winningScore}
        icon={<EagleIcon />}
        iconSide="right"
      />
    </div>
  );
}

function TeamPanel({ name, score, side, color, glowColor, isActive, winningScore, icon, iconSide }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      flexDirection: iconSide === 'right' ? 'row-reverse' : 'row',
      minWidth: '220px',
    }}>
      {/* Icon circle */}
      <div style={{
        width: '64px', height: '64px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}99 0%, ${color}44 100%)`,
        border: `3px solid ${isActive ? glowColor : color}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: isActive ? `0 0 20px ${glowColor}, 0 0 40px ${glowColor}44` : `0 0 10px ${color}44`,
        flexShrink: 0,
        fontSize: '36px',
        transition: 'all 0.3s ease',
      }}>
        {icon}
      </div>

      {/* Score block */}
      <div style={{
        background: `linear-gradient(135deg, ${color}cc, ${color}88)`,
        border: `2px solid ${isActive ? glowColor : color}`,
        borderRadius: '8px',
        padding: '6px 16px',
        textAlign: iconSide === 'right' ? 'right' : 'left',
        boxShadow: isActive ? `0 0 15px ${glowColor}88` : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{
          fontFamily: 'Rajdhani', fontWeight: 700,
          fontSize: '13px', color: '#fff',
          letterSpacing: '1px',
          whiteSpace: 'nowrap',
        }}>{name}</div>
        <div style={{
          fontFamily: 'Courier New, monospace',
          fontSize: '36px', fontWeight: 900,
          color: '#fff',
          textShadow: `0 0 10px ${glowColor}`,
          lineHeight: 1,
        }}>{score}</div>
        <div style={{
          fontSize: '10px', color: 'rgba(255,255,255,0.6)',
          fontFamily: 'Rajdhani', fontWeight: 500,
        }}>TARGET: {winningScore}</div>
      </div>
    </div>
  );
}

function LionIcon() {
  return (
    <svg viewBox="0 0 64 64" width="44" height="44">
      <circle cx="32" cy="32" r="28" fill="#c0392b" opacity="0.3"/>
      <text x="32" y="46" textAnchor="middle" fontSize="36">🦁</text>
    </svg>
  );
}

function EagleIcon() {
  return (
    <svg viewBox="0 0 64 64" width="44" height="44">
      <circle cx="32" cy="32" r="28" fill="#2471a3" opacity="0.3"/>
      <text x="32" y="46" textAnchor="middle" fontSize="36">🦅</text>
    </svg>
  );
}
