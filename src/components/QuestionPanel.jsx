import React from 'react';
import { useViewport } from './hooks/useViewport';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const OPTION_COLORS = ['#c0392b', '#d4a017', '#27ae60', '#2471a3'];

export default function QuestionPanel({
  question,
  answerA,
  answerB,
  onAnswerA,
  onAnswerB,
  resultA,
  resultB,
  isRevealing,
  timeLeft,
}) {
  const { isMobile, isSmallTablet, isTablet, isLarge } = useViewport();
  const compact = isMobile || isSmallTablet;

  if (!question) return null;

  return (
    <div
      className="question-panel-scroll"
      style={{
        background: 'linear-gradient(180deg, #f5e6c8 0%, #ede0b8 100%)',
        borderTop: '3px solid #8b5e00',
        padding: compact
          ? '6px 8px 8px'
          : isTablet
          ? '8px 10px 10px'
          : '10px 14px 10px',
        position: 'relative',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
        flexShrink: 0,
        maxHeight: 'var(--qpanel-maxh)',
        overflowY: 'auto',
      }}
    >
      {/* Decorative top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: 'linear-gradient(90deg, transparent, #ffd700, #ff6600, #ffd700, transparent)',
      }}/>

      {/* Corner decorations — hide on tiny screens */}
      {!isMobile && ['tl','tr','bl','br'].map(pos => (
        <div key={pos} style={{
          position:'absolute',
          width:'16px', height:'16px',
          borderTop: pos.startsWith('t') ? '2px solid #8b5e00' : 'none',
          borderBottom: pos.startsWith('b') ? '2px solid #8b5e00' : 'none',
          borderLeft: pos.endsWith('l') ? '2px solid #8b5e00' : 'none',
          borderRight: pos.endsWith('r') ? '2px solid #8b5e00' : 'none',
          top: pos.startsWith('t') ? '6px' : 'auto',
          bottom: pos.startsWith('b') ? '6px' : 'auto',
          left: pos.endsWith('l') ? '6px' : 'auto',
          right: pos.endsWith('r') ? '6px' : 'auto',
        }}/>
      ))}

      {/* Question header */}
      <div style={{ textAlign: 'center', marginBottom: compact ? '4px' : '6px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          color: '#1a4a8a',
          fontFamily: 'Rajdhani', fontWeight: 700,
          fontSize: compact ? '11px' : 'var(--fs-sm)',
          letterSpacing: compact ? '1px' : '2px',
        }}>
          <span style={{color:'#8b5e00'}}>❧</span>
          {question.type}
          <span style={{
            background: '#2471a3', color: 'white',
            padding: '1px 6px', borderRadius: '10px',
            fontSize: compact ? '10px' : 'var(--fs-xs)',
          }}>({question.typeDesc})</span>
          <span style={{color:'#8b5e00'}}>❧</span>
        </div>
        <div style={{
          fontFamily: 'Rajdhani', fontWeight: 700,
          fontSize: compact ? '15px' : isTablet ? '17px' : 'var(--fs-lg)',
          color: '#1a1a1a', letterSpacing: '0.5px', marginTop: '2px',
          textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
          lineHeight: 1.3,
        }}>
          {question.soal}
        </div>
        <div style={{
          width: '50px', height: '2px',
          background: 'linear-gradient(90deg, transparent, #8b5e00, transparent)',
          margin: '3px auto 0',
        }}/>
      </div>

      {/* ── LAYOUT ─────────────────────────────────────────────────── */}
      {compact ? (
        /* Mobile: stacked — Team A | Options | Team B rows */
        <MobileLayout
          question={question}
          answerA={answerA} answerB={answerB}
          onAnswerA={onAnswerA} onAnswerB={onAnswerB}
          resultA={resultA} resultB={resultB}
          isRevealing={isRevealing}
        />
      ) : (
        /* Tablet/Desktop: 3-column */
        <DesktopLayout
          question={question}
          answerA={answerA} answerB={answerB}
          onAnswerA={onAnswerA} onAnswerB={onAnswerB}
          resultA={resultA} resultB={resultB}
          isRevealing={isRevealing}
          isTablet={isTablet}
          isLarge={isLarge}
        />
      )}

      {/* Result explanation */}
      {isRevealing && question.explanation && (
        <div style={{
          marginTop: '6px',
          background: 'rgba(0,80,0,0.08)',
          border: '1px solid rgba(0,120,0,0.2)',
          borderRadius: '6px',
          padding: compact ? '4px 8px' : '6px 12px',
          textAlign: 'center',
          fontSize: compact ? '11px' : 'var(--fs-sm)',
          color: '#2d5a00',
          fontFamily: 'Rajdhani',
          fontWeight: 600,
          animation: 'floatIn 0.4s ease',
        }}>
          📚 {question.explanation}
        </div>
      )}
    </div>
  );
}

/* ─── Desktop 3-column layout ─────────────────────────────────────── */
function DesktopLayout({ question, answerA, answerB, onAnswerA, onAnswerB, resultA, resultB, isRevealing, isTablet, isLarge }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      gap: isTablet ? '8px' : isLarge ? '20px' : '10px',
      alignItems: 'start',
    }}>
      <TeamAnswerPanel
        team="A" color="#c0392b" glowColor="#ff4444"
        label="TIM A (MERAH)" icon="🦁"
        answers={question.options}
        selected={answerA} result={resultA}
        onAnswer={onAnswerA}
        locked={isRevealing || answerA >= 0}
        isTablet={isTablet}
      />

      <div style={{
        display: 'flex', flexDirection: 'column',
        gap: isTablet ? '4px' : '6px',
        minWidth: isTablet ? '160px' : isLarge ? '280px' : '200px',
      }}>
        {question.options.map((opt, i) => (
          <OptionLabel key={i} index={i} text={opt}
            highlightA={resultA !== null && answerA === i}
            highlightB={resultB !== null && answerB === i}
            correctReveal={isRevealing && i === question.answer}
            resultA={answerA === i ? resultA : null}
            resultB={answerB === i ? resultB : null}
            isTablet={isTablet}
            isLarge={isLarge}
          />
        ))}
      </div>

      <TeamAnswerPanel
        team="B" color="#2471a3" glowColor="#4488ff"
        label="TIM B (BIRU)" icon="🦅"
        answers={question.options}
        selected={answerB} result={resultB}
        onAnswer={onAnswerB}
        locked={isRevealing || answerB >= 0}
        flipped isTablet={isTablet}
      />
    </div>
  );
}

/* ─── Mobile stacked layout ───────────────────────────────────────── */
function MobileLayout({ question, answerA, answerB, onAnswerA, onAnswerB, resultA, resultB, isRevealing }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {/* Options + team buttons side by side per row */}
      {question.options.map((opt, i) => (
        <MobileOptionRow
          key={i}
          index={i} text={opt}
          selectedA={answerA === i} selectedB={answerB === i}
          resultA={answerA === i ? resultA : null}
          resultB={answerB === i ? resultB : null}
          correctReveal={isRevealing && i === question.answer}
          lockedA={isRevealing || answerA >= 0}
          lockedB={isRevealing || answerB >= 0}
          onAnswerA={() => !isRevealing && answerA < 0 && onAnswerA(i)}
          onAnswerB={() => !isRevealing && answerB < 0 && onAnswerB(i)}
        />
      ))}
      {/* Status row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '2px' }}>
        <StatusBadge team="A" color="#c0392b" selected={answerA} result={resultA} />
        <StatusBadge team="B" color="#2471a3" selected={answerB} result={resultB} />
      </div>
    </div>
  );
}

function MobileOptionRow({ index, text, selectedA, selectedB, resultA, resultB, correctReveal, lockedA, lockedB, onAnswerA, onAnswerB }) {
  const bg = correctReveal ? 'rgba(0,180,0,0.15)' : 'rgba(255,255,255,0.5)';
  const border = correctReveal ? '1.5px solid #00aa00' : '1.5px solid rgba(0,0,0,0.1)';

  const btnA = {
    bg: selectedA
      ? (resultA === 'correct' ? 'rgba(0,180,0,0.35)' : resultA === 'wrong' ? 'rgba(180,0,0,0.35)' : 'rgba(192,57,43,0.3)')
      : 'rgba(192,57,43,0.1)',
    border: selectedA
      ? (resultA === 'correct' ? '#00cc00' : resultA === 'wrong' ? '#cc0000' : '#c0392b')
      : 'rgba(192,57,43,0.3)',
  };
  const btnB = {
    bg: selectedB
      ? (resultB === 'correct' ? 'rgba(0,180,0,0.35)' : resultB === 'wrong' ? 'rgba(180,0,0,0.35)' : 'rgba(36,113,163,0.3)')
      : 'rgba(36,113,163,0.1)',
    border: selectedB
      ? (resultB === 'correct' ? '#00cc00' : resultB === 'wrong' ? '#cc0000' : '#2471a3')
      : 'rgba(36,113,163,0.3)',
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '36px 1fr 36px',
      gap: '4px',
      alignItems: 'center',
      background: bg,
      border,
      borderRadius: '6px',
      padding: '3px 4px',
      boxShadow: correctReveal ? '0 0 6px rgba(0,180,0,0.3)' : 'none',
    }}>
      {/* Team A button */}
      <button onClick={onAnswerA} style={{
        width: '36px', height: '36px',
        background: btnA.bg,
        border: `2px solid ${btnA.border}`,
        borderRadius: '6px',
        cursor: lockedA ? 'default' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '16px',
        opacity: lockedA && !selectedA ? 0.45 : 1,
        transition: 'all 0.2s',
        transform: selectedA ? 'scale(1.05)' : 'scale(1)',
        flexShrink: 0,
        touchAction: 'manipulation',
      }}>🦁</button>

      {/* Center option */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        padding: '0 4px',
      }}>
        <div style={{
          background: OPTION_COLORS[index],
          color: 'white', borderRadius: '4px',
          width: '22px', height: '22px', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '11px', fontWeight: 700,
        }}>{OPTION_LABELS[index]}</div>
        <span style={{
          fontFamily: 'Rajdhani', fontWeight: 600,
          fontSize: '13px', color: '#1a1a1a',
          lineHeight: 1.2,
        }}>{text}</span>
        {correctReveal && <span style={{fontSize:'12px', marginLeft: 'auto'}}>✅</span>}
      </div>

      {/* Team B button */}
      <button onClick={onAnswerB} style={{
        width: '36px', height: '36px',
        background: btnB.bg,
        border: `2px solid ${btnB.border}`,
        borderRadius: '6px',
        cursor: lockedB ? 'default' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '16px',
        opacity: lockedB && !selectedB ? 0.45 : 1,
        transition: 'all 0.2s',
        transform: selectedB ? 'scale(1.05)' : 'scale(1)',
        flexShrink: 0,
        touchAction: 'manipulation',
      }}>🦅</button>
    </div>
  );
}

function StatusBadge({ team, color, selected, result }) {
  return (
    <div style={{
      textAlign: 'center', fontSize: '11px',
      fontFamily: 'Rajdhani', fontWeight: 700,
      padding: '3px 6px',
      background: `${color}15`,
      borderRadius: '6px',
      border: `1px solid ${color}44`,
      color: result === 'correct' ? '#00aa00'
           : result === 'wrong' ? '#cc0000'
           : selected >= 0 ? '#888' : color,
    }}>
      {result === 'correct' ? `✓ TIM ${team} BENAR!`
       : result === 'wrong' ? `✗ TIM ${team} SALAH`
       : selected >= 0 ? `⏳ TIM ${team}...`
       : `⚡ TIM ${team}`}
    </div>
  );
}

/* ─── Shared sub-components ───────────────────────────────────────── */
function TeamAnswerPanel({ team, color, glowColor, label, icon, answers, selected, result, onAnswer, locked, flipped, isTablet }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}22, ${color}11)`,
      border: `2px solid ${result === 'correct' ? '#00cc00' : result === 'wrong' ? '#cc0000' : color}44`,
      borderRadius: '10px',
      padding: isTablet ? '6px' : '8px',
      display: 'flex', flexDirection: 'column',
      gap: isTablet ? '3px' : '4px',
      transition: 'all 0.3s',
      boxShadow: result === 'correct' ? '0 0 15px rgba(0,200,0,0.3)' :
                 result === 'wrong' ? '0 0 15px rgba(200,0,0,0.3)' : 'none',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        justifyContent: flipped ? 'flex-end' : 'flex-start',
        marginBottom: '2px',
      }}>
        {!flipped && <span style={{fontSize: isTablet ? '13px' : '16px'}}>{icon}</span>}
        <span style={{
          fontFamily:'Rajdhani', fontWeight:700,
          fontSize: isTablet ? '11px' : 'var(--fs-xs)',
          color, letterSpacing: '1px',
        }}>{label}</span>
        {flipped && <span style={{fontSize: isTablet ? '13px' : '16px'}}>{icon}</span>}
      </div>

      {answers.map((_, i) => (
        <button
          key={i}
          onClick={() => !locked && onAnswer(i)}
          style={{
            display: 'flex', alignItems: 'center',
            gap: '6px',
            justifyContent: flipped ? 'flex-end' : 'flex-start',
            padding: isTablet ? '5px 8px' : '6px 10px',
            background: selected === i
              ? (result === 'correct' ? 'rgba(0,180,0,0.3)' : result === 'wrong' ? 'rgba(180,0,0,0.3)' : `${color}44`)
              : 'rgba(255,255,255,0.4)',
            border: `1.5px solid ${selected === i ? (result === 'correct' ? '#00cc00' : result === 'wrong' ? '#cc0000' : color) : 'rgba(0,0,0,0.1)'}`,
            borderRadius: '6px',
            cursor: locked ? 'default' : 'pointer',
            fontFamily: 'Rajdhani', fontWeight: 600,
            fontSize: isTablet ? '12px' : 'var(--fs-sm)',
            color: '#1a1a1a',
            transition: 'all 0.2s',
            opacity: locked && selected !== i ? 0.6 : 1,
            transform: selected === i ? 'scale(1.02)' : 'scale(1)',
            touchAction: 'manipulation',
          }}
        >
          {flipped ? (
            <>
              <span style={{opacity:0.6, fontSize:'10px'}}>{OPTION_LABELS[i]}</span>
              <div style={{
                background: OPTION_COLORS[i], color:'white', borderRadius:'4px',
                width: isTablet ? '18px' : '20px', height: isTablet ? '18px' : '20px',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'11px', fontWeight:700, flexShrink:0,
              }}>{OPTION_LABELS[i]}</div>
            </>
          ) : (
            <>
              <div style={{
                background: OPTION_COLORS[i], color:'white', borderRadius:'4px',
                width: isTablet ? '18px' : '20px', height: isTablet ? '18px' : '20px',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'11px', fontWeight:700, flexShrink:0,
              }}>{OPTION_LABELS[i]}</div>
              <span style={{opacity:0.6, fontSize:'10px'}}>{OPTION_LABELS[i]}</span>
            </>
          )}
        </button>
      ))}

      <div style={{
        textAlign: 'center', fontSize: '11px',
        fontFamily: 'Rajdhani', fontWeight: 600,
        marginTop: '2px',
        color: result === 'correct' ? '#00aa00' : result === 'wrong' ? '#cc0000' : selected >= 0 ? '#888' : color,
        letterSpacing: '0.5px',
      }}>
        {result === 'correct' ? '✓ BENAR! +1 POIN'
         : result === 'wrong' ? '✗ SALAH!'
         : selected >= 0 ? '⏳ Menunggu...'
         : `⚡ Tim ${team}`}
      </div>
    </div>
  );
}

function OptionLabel({ index, text, highlightA, highlightB, correctReveal, resultA, resultB, isTablet, isLarge }) {
  const bgColor = correctReveal ? 'rgba(0,180,0,0.2)' : 'rgba(255,255,255,0.5)';
  const border = correctReveal ? '1.5px solid #00aa00' : '1.5px solid rgba(0,0,0,0.1)';

  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      gap: isTablet ? '6px' : '8px',
      padding: isTablet ? '5px 8px' : isLarge ? '10px 16px' : '7px 12px',
      background: bgColor, border, borderRadius: '8px',
      transition: 'all 0.3s',
      boxShadow: correctReveal ? '0 0 8px rgba(0,180,0,0.3)' : 'none',
    }}>
      <div style={{
        background: OPTION_COLORS[index], color: 'white',
        borderRadius: '5px',
        width: isTablet ? '20px' : isLarge ? '30px' : '24px',
        height: isTablet ? '20px' : isLarge ? '30px' : '24px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: isTablet ? '11px' : isLarge ? '15px' : '12px',
        fontWeight: 700, flexShrink: 0,
      }}>{OPTION_LABELS[index]}</div>
      <span style={{
        fontFamily: 'Rajdhani', fontWeight: 600,
        fontSize: isTablet ? '13px' : isLarge ? '18px' : '14px',
        color: '#1a1a1a', flex: 1,
      }}>{text}</span>
      <div style={{display:'flex', gap:'3px'}}>
        {highlightA && <span style={{fontSize:'14px', filter: resultA === 'correct' ? 'none' : 'grayscale(100%) opacity(0.5)'}}>🦁</span>}
        {highlightB && <span style={{fontSize:'14px', filter: resultB === 'correct' ? 'none' : 'grayscale(100%) opacity(0.5)'}}>🦅</span>}
        {correctReveal && <span style={{fontSize:'14px'}}>✅</span>}
      </div>
    </div>
  );
}
