import React, { useEffect, useState } from 'react';
import { useViewport } from './hooks/useViewport';

export default function VictoryScreen({ winner, scoreA, scoreB, totalQuestions, onRestart }) {
  const [show, setShow] = useState(false);
  const { isMobile, isSmallTablet, isLarge } = useViewport();
  const compact = isMobile || isSmallTablet;

  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  const isA = winner === 'A';
  const color = isA ? '#c0392b' : '#2471a3';
  const glow = isA ? '#ff4444' : '#4488ff';
  const icon = isA ? '🦁' : '🦅';
  const teamName = isA ? 'TIM A (MERAH)' : 'TIM B (BIRU)';

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(4px)',
    }}>
      {/* Confetti */}
      {show && Array.from({length: compact ? 16 : 30}).map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top: `-${Math.random() * 20}%`,
          fontSize: `${12 + Math.random() * 16}px`,
          animation: `floatIn ${1 + Math.random() * 2}s ease ${Math.random()}s forwards`,
          opacity: 0,
          pointerEvents: 'none',
        }}>
          {['🎉','✨','🌟','🎊','⭐','💫'][Math.floor(Math.random()*6)]}
        </div>
      ))}

      <div style={{
        background: 'linear-gradient(135deg, #1a0a00, #2d1500)',
        border: `3px solid ${color}`,
        borderRadius: compact ? '16px' : '20px',
        padding: compact ? '24px 20px' : isLarge ? '56px' : '40px',
        maxWidth: compact ? '96%' : isLarge ? '600px' : '480px',
        width: compact ? '96%' : '90%',
        textAlign: 'center',
        boxShadow: `0 0 60px ${glow}66, 0 0 120px ${glow}22`,
        animation: show ? 'floatIn 0.5s ease forwards' : 'none',
        opacity: show ? 1 : 0,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse at center, ${glow}11, transparent 70%)`,
          pointerEvents: 'none',
        }}/>

        {/* Trophy */}
        <div style={{
          fontSize: compact ? '56px' : isLarge ? '100px' : '80px',
          marginBottom: compact ? '6px' : '10px',
          animation: 'victoryBounce 1s ease infinite',
          display: 'block',
        }}>🏆</div>

        <div style={{
          fontSize: compact ? '12px' : isLarge ? '20px' : '16px',
          color: '#c8a45a',
          fontFamily: 'Rajdhani', letterSpacing: '4px', fontWeight: 600,
          marginBottom: '4px',
        }}>PEMENANG</div>

        <div style={{ fontSize: compact ? '36px' : isLarge ? '64px' : '48px', marginBottom: '6px' }}>{icon}</div>

        <div style={{
          fontFamily: 'Rajdhani', fontWeight: 900,
          fontSize: compact ? '22px' : isLarge ? '44px' : '32px',
          color,
          textShadow: `0 0 20px ${glow}`,
          letterSpacing: '2px',
          marginBottom: compact ? '14px' : '20px',
        }}>
          {teamName}
        </div>

        {/* Score summary */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: compact ? '12px' : '20px',
          marginBottom: compact ? '14px' : '24px',
        }}>
          {[
            { label: 'TIM A 🦁', score: scoreA, highlight: isA },
            { label: 'TIM B 🦅', score: scoreB, highlight: !isA },
          ].map(({ label, score, highlight }) => (
            <div key={label} style={{
              background: highlight ? `${color}33` : 'rgba(255,255,255,0.05)',
              border: `2px solid ${highlight ? color : 'rgba(255,255,255,0.1)'}`,
              borderRadius: '10px',
              padding: compact ? '8px 16px' : isLarge ? '16px 32px' : '12px 24px',
              boxShadow: highlight ? `0 0 20px ${glow}44` : 'none',
            }}>
              <div style={{ fontSize: compact ? '10px' : isLarge ? '16px' : '12px', color: '#aaa', fontFamily: 'Rajdhani', letterSpacing: '1px' }}>{label}</div>
              <div style={{
                fontSize: compact ? '32px' : isLarge ? '56px' : '40px',
                fontWeight: 900, fontFamily: 'Courier New, monospace',
                color: highlight ? '#fff' : '#888',
                textShadow: highlight ? `0 0 10px ${glow}` : 'none',
              }}>{score}</div>
            </div>
          ))}
        </div>

        <div style={{
          fontSize: compact ? '11px' : isLarge ? '16px' : '13px',
          color: '#c8a45a',
          fontFamily: 'Rajdhani', marginBottom: compact ? '18px' : '28px', opacity: 0.8,
        }}>
          Total {totalQuestions} soal terjawab · Selesai!
        </div>

        <button
          onClick={onRestart}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}aa)`,
            border: `2px solid ${glow}`,
            borderRadius: '12px',
            padding: compact ? '12px 28px' : isLarge ? '18px 56px' : '14px 40px',
            color: 'white',
            fontFamily: 'Rajdhani', fontWeight: 700,
            fontSize: compact ? '15px' : isLarge ? '22px' : '18px',
            letterSpacing: '2px',
            cursor: 'pointer',
            boxShadow: `0 0 20px ${glow}66`,
            transition: 'all 0.2s',
            width: compact ? '100%' : 'auto',
            minHeight: '44px',
            touchAction: 'manipulation',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        >
          🔄 MAIN LAGI
        </button>
      </div>
    </div>
  );
}
