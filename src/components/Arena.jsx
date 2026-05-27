import React, { useEffect, useState } from 'react';

// Characters as CSS/emoji art - we'll use SVG characters
const Character = ({ team, state, index }) => {
  const isRed = team === 'A';
  const baseColor = isRed ? '#8B4513' : '#1a3a6b';
  const clothColor = isRed ? '#c0392b' : '#2471a3';
  const headband = isRed ? '#ff6600' : '#4488ff';

  const stateStyle = {
    idle: { transform: 'rotate(0deg)', filter: 'none' },
    pulling: { transform: isRed ? 'rotate(-8deg) translateX(-3px)' : 'rotate(8deg) translateX(3px)', filter: 'none' },
    stumbling: { transform: isRed ? 'rotate(12deg) translateX(5px)' : 'rotate(-12deg) translateX(-5px)', filter: 'brightness(0.8)' },
    victory: { transform: 'scale(1.1) translateY(-4px)', filter: `drop-shadow(0 0 8px ${isRed ? '#ff4444' : '#4488ff'})` },
  };

  const delay = index * 0.05;

  return (
    <div style={{
      width: '52px',
      height: '70px',
      position: 'relative',
      transition: 'transform 0.3s ease, filter 0.3s ease',
      ...stateStyle[state] || stateStyle.idle,
      animationDelay: `${delay}s`,
    }}>
      <svg viewBox="0 0 52 70" width="52" height="70">
        {/* Shadow */}
        <ellipse cx="26" cy="68" rx="18" ry="4" fill="rgba(0,0,0,0.3)"/>
        
        {/* Legs */}
        <rect x="16" y="50" width="8" height="18" rx="3" fill={baseColor} transform={state === 'pulling' ? `rotate(${isRed?'-5':'5'}, 20, 50)` : ''}/>
        <rect x="27" y="50" width="8" height="18" rx="3" fill={baseColor} transform={state === 'pulling' ? `rotate(${isRed?'5':'-5'}, 31, 50)` : ''}/>
        
        {/* Batik skirt/pants */}
        <rect x="14" y="38" width="24" height="16" rx="3" fill={clothColor}/>
        {/* Batik pattern */}
        {[16,20,24,28,32].map((x,i) => (
          <circle key={i} cx={x} cy={44} r="1.5" fill="rgba(255,255,255,0.2)" />
        ))}
        
        {/* Body/torso */}
        <rect x="15" y="24" width="22" height="16" rx="4" fill={clothColor}/>
        
        {/* Arms */}
        {isRed ? (
          <>
            <rect x="4" y="26" width="14" height="7" rx="3" fill={baseColor} transform="rotate(-10, 4, 30)"/>
            <rect x="4" y="35" width="14" height="7" rx="3" fill={baseColor} transform="rotate(10, 4, 38)"/>
          </>
        ) : (
          <>
            <rect x="34" y="26" width="14" height="7" rx="3" fill={baseColor} transform="rotate(10, 48, 30)"/>
            <rect x="34" y="35" width="14" height="7" rx="3" fill={baseColor} transform="rotate(-10, 48, 38)"/>
          </>
        )}
        
        {/* Head */}
        <ellipse cx="26" cy="18" rx="12" ry="12" fill="#D4A76A"/>
        
        {/* Hair */}
        <ellipse cx="26" cy="10" rx="12" ry="7" fill="#3d1f00"/>
        
        {/* Headband */}
        <rect x="14" y="13" width="24" height="5" rx="2" fill={headband}/>
        
        {/* Face */}
        {/* Eyes */}
        <ellipse cx="21" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
        <ellipse cx="31" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
        <ellipse cx="21" cy="17" rx="1" ry="1.5" fill="white"/>
        <ellipse cx="31" cy="17" rx="1" ry="1.5" fill="white"/>
        
        {/* Mouth */}
        {state === 'victory' ? (
          <path d="M 20,24 Q 26,28 32,24" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        ) : state === 'stumbling' ? (
          <path d="M 20,25 Q 26,22 32,25" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        ) : (
          <path d="M 21,23 Q 26,26 31,23" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        )}

        {/* Sweat drops if stumbling */}
        {state === 'stumbling' && (
          <>
            <ellipse cx="38" cy="12" rx="2" ry="3" fill="#88aaff" opacity="0.7"/>
            <ellipse cx="42" cy="16" rx="1.5" ry="2.5" fill="#88aaff" opacity="0.5"/>
          </>
        )}

        {/* Shine if victory */}
        {state === 'victory' && (
          <>
            <text x="40" y="10" fontSize="8" fill="#ffd700" opacity="0.9">✦</text>
            <text x="2" y="14" fontSize="6" fill="#ffd700" opacity="0.7">✦</text>
          </>
        )}
      </svg>
    </div>
  );
};

export default function Arena({ ropePosition, lastScored, animState }) {
  // ropePosition: -5 to +5, negative = Tim A winning, positive = Tim B winning
  const ropeShift = ropePosition * 18; // pixels shift
  const markerOffset = 50 + (ropePosition * 6); // percentage

  const teamAState = animState?.A || 'idle';
  const teamBState = animState?.B || 'idle';

  return (
    <div style={{
      position: 'relative',
      flex: 1,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #87CEEB 0%, #b8e4f9 30%, #5a9e30 70%, #3d7a1a 100%)',
    }}>
      {/* Sky gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #4a90d9 0%, #87ceeb 25%, transparent 50%)',
      }}/>

      {/* Background village scene */}
      <div style={{ position: 'absolute', top: '5%', left: 0, right: 0, bottom: 0 }}>
        {/* Distant trees */}
        {[5, 12, 18, 25, 72, 78, 84, 90].map((x, i) => (
          <div key={i} style={{
            position: 'absolute', left: `${x}%`, top: '15%',
            width: '40px',
          }}>
            <svg viewBox="0 0 40 60" width="40" height="60">
              <rect x="16" y="40" width="8" height="20" fill="#5d3a1a"/>
              <ellipse cx="20" cy="28" rx="16" ry="20" fill="#2e7d32" opacity="0.8"/>
              <ellipse cx="20" cy="24" rx="12" ry="16" fill="#388e3c" opacity="0.9"/>
            </svg>
          </div>
        ))}

        {/* Javanese house / Joglo - left */}
        <div style={{ position: 'absolute', left: '22%', top: '5%' }}>
          <svg viewBox="0 0 120 100" width="120" height="100">
            <rect x="20" y="55" width="80" height="45" fill="#c8a05a"/>
            <polygon points="10,55 60,10 110,55" fill="#8B4513"/>
            <polygon points="20,55 60,18 100,55" fill="#A0522D"/>
            {/* Roof ridges */}
            <line x1="60" y1="10" x2="60" y2="55" stroke="#5d3a1a" strokeWidth="2"/>
            {/* Door */}
            <rect x="48" y="70" width="24" height="30" fill="#3d1f00"/>
            <rect x="30" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
            <rect x="76" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
          </svg>
        </div>

        {/* Main Pendopo - center */}
        <div style={{ position: 'absolute', left: '50%', top: '0%', transform: 'translateX(-50%)' }}>
          <svg viewBox="0 0 180 120" width="180" height="120">
            <rect x="20" y="70" width="140" height="50" fill="#c8a05a"/>
            <polygon points="0,70 90,10 180,70" fill="#6B3A1A"/>
            <polygon points="15,70 90,20 165,70" fill="#8B4513"/>
            <polygon points="30,70 90,28 150,70" fill="#A0522D"/>
            {/* Pillars */}
            {[40, 70, 100, 130].map((x,i) => (
              <rect key={i} x={x} y="70" width="8" height="50" fill="#7a5c1e"/>
            ))}
            {/* Flags */}
            <rect x="0" y="10" width="3" height="40" fill="#5d3a1a"/>
            <polygon points="3,10 20,20 3,30" fill="red"/>
            <rect x="177" y="10" width="3" height="40" fill="#5d3a1a"/>
            <polygon points="177,10 160,20 177,30" fill="red"/>
          </svg>
        </div>

        {/* Right house */}
        <div style={{ position: 'absolute', right: '22%', top: '5%' }}>
          <svg viewBox="0 0 120 100" width="120" height="100">
            <rect x="20" y="55" width="80" height="45" fill="#c8a05a"/>
            <polygon points="10,55 60,10 110,55" fill="#8B4513"/>
            <polygon points="20,55 60,18 100,55" fill="#A0522D"/>
            <line x1="60" y1="10" x2="60" y2="55" stroke="#5d3a1a" strokeWidth="2"/>
            <rect x="48" y="70" width="24" height="30" fill="#3d1f00"/>
            <rect x="30" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
            <rect x="76" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
          </svg>
        </div>
      </div>

      {/* Ground */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: 'linear-gradient(180deg, #5a9e30 0%, #3d7a1a 40%, #2d5a12 100%)',
      }}>
        {/* Grass detail */}
        {Array.from({length: 20}).map((_,i) => (
          <div key={i} style={{
            position:'absolute',
            left: `${i*5+2}%`,
            bottom: '80%',
            fontSize: '14px',
            opacity: 0.4,
          }}>🌿</div>
        ))}
        {/* Flowers */}
        {[8,22,45,60,78,92].map((x,i) => (
          <div key={i} style={{
            position:'absolute', left:`${x}%`, bottom:'75%', fontSize:'12px', opacity:0.6
          }}>🌸</div>
        ))}
      </div>

      {/* CHARACTERS + ROPE ROW */}
      <div style={{
        position: 'absolute',
        bottom: '32%',
        left: 0, right: 0,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: '0 20px',
      }}>
        {/* Team A characters (left side) */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '-6px',
          transform: `translateX(${ropeShift * 0.5}px)`,
          transition: 'transform 0.4s ease',
          animation: teamAState === 'pulling' ? 'pullLeft 0.4s ease infinite' : 'none',
        }}>
          {[0,1,2,3,4,5].map(i => (
            <Character key={i} team="A" state={teamAState} index={i}/>
          ))}
        </div>

        {/* THE ROPE */}
        <div style={{
          position: 'relative',
          width: '160px',
          height: '20px',
          flexShrink: 0,
          marginBottom: '22px',
        }}>
          <svg viewBox="0 0 160 20" width="160" height="20" style={{overflow:'visible'}}>
            {/* Rope shadow */}
            <path d={`M 0,12 Q 40,${10 + ropePosition} 80,${12 + ropePosition*0.5} Q 120,${14 - ropePosition*0.5} 160,12`}
              stroke="rgba(0,0,0,0.3)" strokeWidth="10" fill="none" strokeLinecap="round"/>
            {/* Rope main */}
            <path d={`M 0,10 Q 40,${8 + ropePosition} 80,${10 + ropePosition*0.5} Q 120,${12 - ropePosition*0.5} 160,10`}
              stroke="#c0392b" strokeWidth="7" fill="none" strokeLinecap="round"
              strokeDasharray="12 3"/>
            {/* Rope highlight */}
            <path d={`M 0,8 Q 40,${6 + ropePosition} 80,${8 + ropePosition*0.5} Q 120,${10 - ropePosition*0.5} 160,8`}
              stroke="#e74c3c" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6"/>
            {/* Center marker */}
            <circle
              cx={80 + ropeShift * 0.3}
              cy={10}
              r="7"
              fill="#ffd700"
              stroke="#8b5e00"
              strokeWidth="2"
            />
            <circle
              cx={80 + ropeShift * 0.3}
              cy={10}
              r="4"
              fill="#ff4500"
            />
          </svg>
        </div>

        {/* Team B characters (right side) */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '-6px',
          transform: `translateX(${ropeShift * 0.5}px)`,
          transition: 'transform 0.4s ease',
          animation: teamBState === 'pulling' ? 'pullRight 0.4s ease infinite' : 'none',
        }}>
          {[0,1,2,3,4,5].map(i => (
            <Character key={i} team="B" state={teamBState} index={i}/>
          ))}
        </div>
      </div>

      {/* Score indicator above rope */}
      <div style={{
        position: 'absolute',
        bottom: '54%',
        left: '50%',
        transform: `translateX(calc(-50% + ${ropeShift * 0.3}px))`,
        transition: 'transform 0.4s ease',
      }}>
        {/* Visual rope tug indicator bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '20px',
          padding: '3px 10px',
          border: '1px solid rgba(255,215,0,0.3)',
        }}>
          <span style={{fontSize:'10px',color:'#ff4444', fontFamily:'Rajdhani', fontWeight:700}}>A</span>
          <div style={{
            width: '80px', height: '8px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              left: 0, top: 0, bottom: 0,
              width: `${50 - ropePosition * 5}%`,
              background: 'linear-gradient(90deg, #ff4444, #ff8800)',
              borderRadius: '4px',
              transition: 'width 0.4s ease',
            }}/>
            <div style={{
              position: 'absolute',
              right: 0, top: 0, bottom: 0,
              width: `${50 + ropePosition * 5}%`,
              background: 'linear-gradient(270deg, #4488ff, #0044cc)',
              borderRadius: '4px',
              transition: 'width 0.4s ease',
            }}/>
          </div>
          <span style={{fontSize:'10px',color:'#4488ff', fontFamily:'Rajdhani', fontWeight:700}}>B</span>
        </div>
      </div>
    </div>
  );
}
