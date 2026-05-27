import React from 'react';
import { useViewport } from './hooks/useViewport';

const Character = ({ team, state, index, size = 52 }) => {
  const isRed = team === 'A';
  const baseColor = isRed ? '#8B4513' : '#1a3a6b';
  const clothColor = isRed ? '#c0392b' : '#2471a3';
  const headband = isRed ? '#ff6600' : '#4488ff';
  const h = Math.round(size * 1.346);

  const stateStyle = {
    idle: { transform: 'rotate(0deg)', filter: 'none' },
    pulling: {
      transform: isRed ? 'rotate(-8deg) translateX(-3px)' : 'rotate(8deg) translateX(3px)',
      filter: 'none',
    },
    stumbling: {
      transform: isRed ? 'rotate(12deg) translateX(5px)' : 'rotate(-12deg) translateX(-5px)',
      filter: 'brightness(0.8)',
    },
    victory: {
      transform: 'scale(1.1) translateY(-4px)',
      filter: `drop-shadow(0 0 8px ${isRed ? '#ff4444' : '#4488ff'})`,
    },
  };

  return (
    <div style={{
      width: `${size}px`, height: `${h}px`,
      position: 'relative',
      transition: 'transform 0.3s ease, filter 0.3s ease',
      ...stateStyle[state] || stateStyle.idle,
      animationDelay: `${index * 0.05}s`,
      flexShrink: 0,
    }}>
      <svg viewBox="0 0 52 70" width={size} height={h}>
        <ellipse cx="26" cy="68" rx="18" ry="4" fill="rgba(0,0,0,0.3)"/>
        <rect x="16" y="50" width="8" height="18" rx="3" fill={baseColor} transform={state === 'pulling' ? `rotate(${isRed?'-5':'5'}, 20, 50)` : ''}/>
        <rect x="27" y="50" width="8" height="18" rx="3" fill={baseColor} transform={state === 'pulling' ? `rotate(${isRed?'5':'-5'}, 31, 50)` : ''}/>
        <rect x="14" y="38" width="24" height="16" rx="3" fill={clothColor}/>
        {[16,20,24,28,32].map((x,i) => (
          <circle key={i} cx={x} cy={44} r="1.5" fill="rgba(255,255,255,0.2)" />
        ))}
        <rect x="15" y="24" width="22" height="16" rx="4" fill={clothColor}/>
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
        <ellipse cx="26" cy="18" rx="12" ry="12" fill="#D4A76A"/>
        <ellipse cx="26" cy="10" rx="12" ry="7" fill="#3d1f00"/>
        <rect x="14" y="13" width="24" height="5" rx="2" fill={headband}/>
        <ellipse cx="21" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
        <ellipse cx="31" cy="18" rx="2.5" ry="3" fill="#1a1a1a"/>
        <ellipse cx="21" cy="17" rx="1" ry="1.5" fill="white"/>
        <ellipse cx="31" cy="17" rx="1" ry="1.5" fill="white"/>
        {state === 'victory' ? (
          <path d="M 20,24 Q 26,28 32,24" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        ) : state === 'stumbling' ? (
          <path d="M 20,25 Q 26,22 32,25" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        ) : (
          <path d="M 21,23 Q 26,26 31,23" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
        )}
        {state === 'stumbling' && (
          <>
            <ellipse cx="38" cy="12" rx="2" ry="3" fill="#88aaff" opacity="0.7"/>
            <ellipse cx="42" cy="16" rx="1.5" ry="2.5" fill="#88aaff" opacity="0.5"/>
          </>
        )}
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
  const { isMobile, isSmallTablet, isTablet, isLarge, is4K, width } = useViewport();

  const compact = isMobile || isSmallTablet;

  // Responsive character count & size
  const charCount = isMobile ? 3 : isSmallTablet ? 4 : isTablet ? 5 : 6;
  const charSize = isMobile ? 32 : isSmallTablet ? 38 : isTablet ? 44 : isLarge ? 64 : is4K ? 80 : 52;

  // Rope
  const ropeShift = ropePosition * (isMobile ? 12 : isTablet ? 16 : 18);
  const ropeW = isMobile ? 80 : isSmallTablet ? 100 : isTablet ? 130 : isLarge ? 220 : 160;
  const ropeH = Math.round(ropeW * 0.125);

  const teamAState = animState?.A || 'idle';
  const teamBState = animState?.B || 'idle';

  // Background buildings - hide on very small screens
  const showBuildings = !isMobile;
  const showTrees = !isMobile;

  return (
    <div style={{
      position: 'relative',
      flex: 1,
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #87CEEB 0%, #b8e4f9 30%, #5a9e30 70%, #3d7a1a 100%)',
      minHeight: 0,
    }}>
      {/* Sky */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #4a90d9 0%, #87ceeb 25%, transparent 50%)',
      }}/>

      {/* Background scene */}
      <div style={{ position: 'absolute', top: '5%', left: 0, right: 0, bottom: 0 }}>
        {/* Trees */}
        {showTrees && [5, 12, 18, 25, 72, 78, 84, 90].map((x, i) => {
          const treeSize = isLarge ? 56 : isTablet ? 44 : 40;
          return (
            <div key={i} style={{
              position: 'absolute', left: `${x}%`, top: '15%',
              width: `${treeSize}px`,
            }}>
              <svg viewBox="0 0 40 60" width={treeSize} height={Math.round(treeSize * 1.5)}>
                <rect x="16" y="40" width="8" height="20" fill="#5d3a1a"/>
                <ellipse cx="20" cy="28" rx="16" ry="20" fill="#2e7d32" opacity="0.8"/>
                <ellipse cx="20" cy="24" rx="12" ry="16" fill="#388e3c" opacity="0.9"/>
              </svg>
            </div>
          );
        })}

        {/* Buildings */}
        {showBuildings && (
          <>
            {/* Left house */}
            <div style={{ position: 'absolute', left: '22%', top: '5%' }}>
              <svg viewBox="0 0 120 100" width={isLarge ? 160 : isTablet ? 100 : 120} height={isLarge ? 134 : isTablet ? 84 : 100}>
                <rect x="20" y="55" width="80" height="45" fill="#c8a05a"/>
                <polygon points="10,55 60,10 110,55" fill="#8B4513"/>
                <polygon points="20,55 60,18 100,55" fill="#A0522D"/>
                <line x1="60" y1="10" x2="60" y2="55" stroke="#5d3a1a" strokeWidth="2"/>
                <rect x="48" y="70" width="24" height="30" fill="#3d1f00"/>
                <rect x="30" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
                <rect x="76" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
              </svg>
            </div>

            {/* Center Pendopo */}
            <div style={{ position: 'absolute', left: '50%', top: '0%', transform: 'translateX(-50%)' }}>
              <svg viewBox="0 0 180 120" width={isLarge ? 240 : isTablet ? 150 : 180} height={isLarge ? 160 : isTablet ? 100 : 120}>
                <rect x="20" y="70" width="140" height="50" fill="#c8a05a"/>
                <polygon points="0,70 90,10 180,70" fill="#6B3A1A"/>
                <polygon points="15,70 90,20 165,70" fill="#8B4513"/>
                <polygon points="30,70 90,28 150,70" fill="#A0522D"/>
                {[40, 70, 100, 130].map((x,i) => (
                  <rect key={i} x={x} y="70" width="8" height="50" fill="#7a5c1e"/>
                ))}
                <rect x="0" y="10" width="3" height="40" fill="#5d3a1a"/>
                <polygon points="3,10 20,20 3,30" fill="red"/>
                <rect x="177" y="10" width="3" height="40" fill="#5d3a1a"/>
                <polygon points="177,10 160,20 177,30" fill="red"/>
              </svg>
            </div>

            {/* Right house */}
            <div style={{ position: 'absolute', right: '22%', top: '5%' }}>
              <svg viewBox="0 0 120 100" width={isLarge ? 160 : isTablet ? 100 : 120} height={isLarge ? 134 : isTablet ? 84 : 100}>
                <rect x="20" y="55" width="80" height="45" fill="#c8a05a"/>
                <polygon points="10,55 60,10 110,55" fill="#8B4513"/>
                <polygon points="20,55 60,18 100,55" fill="#A0522D"/>
                <line x1="60" y1="10" x2="60" y2="55" stroke="#5d3a1a" strokeWidth="2"/>
                <rect x="48" y="70" width="24" height="30" fill="#3d1f00"/>
                <rect x="30" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
                <rect x="76" y="62" width="14" height="20" rx="1" fill="#4a90d9" opacity="0.5"/>
              </svg>
            </div>
          </>
        )}
      </div>

      {/* Ground */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: 'linear-gradient(180deg, #5a9e30 0%, #3d7a1a 40%, #2d5a12 100%)',
      }}>
        {!isMobile && Array.from({length: 20}).map((_,i) => (
          <div key={i} style={{
            position:'absolute', left: `${i*5+2}%`, bottom: '80%',
            fontSize: isLarge ? '20px' : '14px', opacity: 0.4,
          }}>🌿</div>
        ))}
        {[8,22,45,60,78,92].map((x,i) => (
          <div key={i} style={{
            position:'absolute', left:`${x}%`, bottom:'75%',
            fontSize: isMobile ? '10px' : isLarge ? '18px' : '12px', opacity:0.6
          }}>🌸</div>
        ))}
      </div>

      {/* CHARACTERS + ROPE */}
      <div style={{
        position: 'absolute',
        bottom: '30%',
        left: 0, right: 0,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: compact ? '0 8px' : '0 20px',
      }}>
        {/* Team A */}
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          transform: `translateX(${ropeShift * 0.5}px)`,
          transition: 'transform 0.4s ease',
          animation: teamAState === 'pulling' ? 'pullLeft 0.4s ease infinite' : 'none',
        }}>
          {Array.from({length: charCount}).map((_, i) => (
            <Character key={i} team="A" state={teamAState} index={i} size={charSize}/>
          ))}
        </div>

        {/* Rope */}
        <div style={{
          position: 'relative',
          width: `${ropeW}px`, height: `${ropeH}px`,
          flexShrink: 0,
          marginBottom: compact ? '12px' : '22px',
        }}>
          <svg viewBox={`0 0 ${ropeW} 20`} width={ropeW} height={ropeH} style={{overflow:'visible'}}>
            <path d={`M 0,12 Q ${ropeW*.25},${10+ropePosition} ${ropeW*.5},${12+ropePosition*.5} Q ${ropeW*.75},${14-ropePosition*.5} ${ropeW},12`}
              stroke="rgba(0,0,0,0.3)" strokeWidth="10" fill="none" strokeLinecap="round"/>
            <path d={`M 0,10 Q ${ropeW*.25},${8+ropePosition} ${ropeW*.5},${10+ropePosition*.5} Q ${ropeW*.75},${12-ropePosition*.5} ${ropeW},10`}
              stroke="#c0392b" strokeWidth="7" fill="none" strokeLinecap="round" strokeDasharray="12 3"/>
            <path d={`M 0,8 Q ${ropeW*.25},${6+ropePosition} ${ropeW*.5},${8+ropePosition*.5} Q ${ropeW*.75},${10-ropePosition*.5} ${ropeW},8`}
              stroke="#e74c3c" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6"/>
            <circle cx={ropeW*.5 + ropeShift*0.3} cy={10} r={compact ? 5 : 7} fill="#ffd700" stroke="#8b5e00" strokeWidth="2"/>
            <circle cx={ropeW*.5 + ropeShift*0.3} cy={10} r={compact ? 3 : 4} fill="#ff4500"/>
          </svg>
        </div>

        {/* Team B */}
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          transform: `translateX(${ropeShift * 0.5}px)`,
          transition: 'transform 0.4s ease',
          animation: teamBState === 'pulling' ? 'pullRight 0.4s ease infinite' : 'none',
        }}>
          {Array.from({length: charCount}).map((_, i) => (
            <Character key={i} team="B" state={teamBState} index={i} size={charSize}/>
          ))}
        </div>
      </div>

      {/* Tug indicator bar */}
      <div style={{
        position: 'absolute',
        bottom: compact ? '52%' : '54%',
        left: '50%',
        transform: `translateX(calc(-50% + ${ropeShift * 0.3}px))`,
        transition: 'transform 0.4s ease',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '20px',
          padding: compact ? '2px 6px' : '3px 10px',
          border: '1px solid rgba(255,215,0,0.3)',
        }}>
          <span style={{fontSize: compact ? '9px' : '10px', color:'#ff4444', fontFamily:'Rajdhani', fontWeight:700}}>A</span>
          <div style={{
            width: compact ? '50px' : '80px', height: '8px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '4px', overflow: 'hidden', position: 'relative',
          }}>
            <div style={{
              position:'absolute', left:0, top:0, bottom:0,
              width:`${50-ropePosition*5}%`,
              background:'linear-gradient(90deg, #ff4444, #ff8800)',
              borderRadius:'4px', transition:'width 0.4s ease',
            }}/>
            <div style={{
              position:'absolute', right:0, top:0, bottom:0,
              width:`${50+ropePosition*5}%`,
              background:'linear-gradient(270deg, #4488ff, #0044cc)',
              borderRadius:'4px', transition:'width 0.4s ease',
            }}/>
          </div>
          <span style={{fontSize: compact ? '9px' : '10px', color:'#4488ff', fontFamily:'Rajdhani', fontWeight:700}}>B</span>
        </div>
      </div>
    </div>
  );
}
