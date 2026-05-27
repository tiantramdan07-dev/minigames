import React, { useState } from 'react';
import { WINNING_SCORE } from '../data/questions';

export default function StartScreen({ onStart }) {
  const [nameA, setNameA] = useState('Tim Merah');
  const [nameB, setNameB] = useState('Tim Biru');

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'linear-gradient(180deg, #0d0500 0%, #1a0900 50%, #0d0500 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
      overflow: 'hidden',
    }}>
      {/* Animated background decorations */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          radial-gradient(ellipse at 20% 50%, rgba(192,57,43,0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 50%, rgba(36,113,163,0.15) 0%, transparent 50%)
        `,
      }}/>

      {/* Javanese pattern border top/bottom */}
      {['top','bottom'].map(pos => (
        <div key={pos} style={{
          position:'absolute', [pos]:0, left:0, right:0, height:'6px',
          background: 'linear-gradient(90deg, #8b5e00, #ffd700, #ff6600, #ffd700, #8b5e00)',
        }}/>
      ))}

      <div style={{
        maxWidth: '560px', width: '90%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
        animation: 'floatIn 0.6s ease',
        position: 'relative', zIndex: 1,
      }}>
        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '13px', color: '#c8a45a',
            fontFamily: 'Rajdhani', letterSpacing: '6px', fontWeight: 600,
            marginBottom: '8px',
          }}>MEDIA PEMBELAJARAN INTERAKTIF</div>

          <div style={{
            fontFamily: 'Rajdhani', fontWeight: 900,
            fontSize: '52px', lineHeight: 1,
            background: 'linear-gradient(180deg, #ffd700 0%, #ff8c00 50%, #ffd700 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'pulseGold 3s ease infinite',
            letterSpacing: '2px',
            marginBottom: '6px',
          }}>
            TARIK CANGKRIMAN
          </div>

          <div style={{
            fontSize: '15px', color: '#c8a45a',
            fontFamily: 'Rajdhani', fontWeight: 600, letterSpacing: '3px',
          }}>
            🏛 Teka-Teki Bahasa Jawa 🏛
          </div>
        </div>

        {/* Description */}
        <div style={{
          background: 'rgba(255,215,0,0.05)',
          border: '1px solid rgba(255,215,0,0.2)',
          borderRadius: '12px',
          padding: '14px 20px',
          textAlign: 'center',
          maxWidth: '440px',
        }}>
          <p style={{ color: '#c8b87a', fontFamily: 'Rajdhani', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
            Dua tim bersaing menjawab cangkriman Bahasa Jawa secara <strong style={{color:'#ffd700'}}>bersamaan</strong>.
            Tim yang lebih banyak menjawab benar mencapai <strong style={{color:'#ffd700'}}>{WINNING_SCORE} poin</strong> terlebih dahulu adalah pemenangnya!
          </p>
        </div>

        {/* Team name inputs */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px',
          width: '100%',
        }}>
          <TeamInput
            label="TIM A 🦁" color="#c0392b" glow="#ff4444"
            value={nameA}
            onChange={e => setNameA(e.target.value)}
          />
          <TeamInput
            label="TIM B 🦅" color="#2471a3" glow="#4488ff"
            value={nameB}
            onChange={e => setNameB(e.target.value)}
          />
        </div>

        {/* Controls info */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px',
          padding: '14px 20px',
          width: '100%',
        }}>
          <div style={{
            textAlign: 'center', color: '#c8a45a',
            fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '12px',
            letterSpacing: '2px', marginBottom: '10px',
          }}>KONTROL PERMAINAN</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {[
              { team: 'A 🦁', keys: 'Panel jawaban sebelah kiri', color: '#c0392b' },
              { team: 'B 🦅', keys: 'Panel jawaban sebelah kanan', color: '#2471a3' },
            ].map(({ team, keys, color }) => (
              <div key={team} style={{
                background: `${color}22`, border: `1px solid ${color}44`,
                borderRadius: '8px', padding: '8px 12px',
              }}>
                <div style={{ color, fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '12px' }}>TIM {team}</div>
                <div style={{ color: '#aaa', fontSize: '12px', fontFamily: 'Rajdhani', marginTop: '2px' }}>{keys}</div>
              </div>
            ))}
          </div>
          {/* <div style={{
            textAlign: 'center', color: '#888',
            fontSize: '11px', fontFamily: 'Rajdhani', marginTop: '8px',
          }}>
            Tim A: Tekan <kbd style={kbdStyle}>1</kbd><kbd style={kbdStyle}>2</kbd><kbd style={kbdStyle}>3</kbd><kbd style={kbdStyle}>4</kbd> | Tim B: Klik tombol di panel kanan
          </div> */}
        </div>

        {/* Start button */}
        <button
          onClick={() => onStart(nameA || 'Tim Merah', nameB || 'Tim Biru')}
          style={{
            background: 'linear-gradient(135deg, #8b5e00, #ffd700, #ff6600, #ffd700, #8b5e00)',
            backgroundSize: '200% 100%',
            border: '2px solid #ffd700',
            borderRadius: '14px',
            padding: '16px 60px',
            color: '#1a0900',
            fontFamily: 'Rajdhani', fontWeight: 900,
            fontSize: '22px', letterSpacing: '3px',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(255,200,0,0.5)',
            transition: 'all 0.2s',
            animation: 'pulseGold 2s ease infinite',
          }}
          onMouseEnter={e => { e.target.style.transform='scale(1.05)'; e.target.style.boxShadow='0 0 50px rgba(255,200,0,0.8)'; }}
          onMouseLeave={e => { e.target.style.transform='scale(1)'; e.target.style.boxShadow='0 0 30px rgba(255,200,0,0.5)'; }}
        >
          ⚡ MULAI PERTANDINGAN ⚡
        </button>

        {/* Footer deco */}
        <div style={{
          color: '#8b6914', fontSize: '14px', letterSpacing: '4px',
          fontFamily: 'serif', opacity: 0.6,
        }}>
          ꦲꦤꦕꦫꦏꦢꦠꦱꦮꦭ
        </div>
      </div>
    </div>
  );
}

const kbdStyle = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '4px',
  padding: '1px 5px',
  fontSize: '11px',
  color: '#ddd',
  margin: '0 2px',
  fontFamily: 'monospace',
};

function TeamInput({ label, color, glow, value, onChange }) {
  return (
    <div style={{
      background: `${color}11`,
      border: `2px solid ${color}44`,
      borderRadius: '10px',
      padding: '12px',
    }}>
      <label style={{
        display: 'block',
        color, fontFamily: 'Rajdhani', fontWeight: 700,
        fontSize: '13px', letterSpacing: '1px', marginBottom: '6px',
      }}>{label}</label>
      <input
        value={value}
        onChange={onChange}
        maxLength={20}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.05)',
          border: `1px solid ${color}66`,
          borderRadius: '6px',
          padding: '8px 10px',
          color: '#fff',
          fontFamily: 'Rajdhani', fontWeight: 600, fontSize: '14px',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}
