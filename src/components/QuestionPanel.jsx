import React from 'react';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const OPTION_COLORS = ['#c0392b', '#d4a017', '#27ae60', '#2471a3'];

export default function QuestionPanel({
  question,
  answerA,      // selected answer index by team A (-1 = none, -2 = locked)
  answerB,      // selected answer index by team B
  onAnswerA,
  onAnswerB,
  resultA,      // null | 'correct' | 'wrong'
  resultB,
  isRevealing,
  timeLeft,
}) {
  if (!question) return null;

  return (
    <div style={{
      background: 'linear-gradient(180deg, #f5e6c8 0%, #ede0b8 100%)',
      borderTop: '3px solid #8b5e00',
      padding: '10px 14px 10px',
      position: 'relative',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
    }}>
      {/* Decorative border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: 'linear-gradient(90deg, transparent, #ffd700, #ff6600, #ffd700, transparent)',
      }}/>

      {/* Corner decorations */}
      {['tl','tr','bl','br'].map(pos => (
        <div key={pos} style={{
          position:'absolute',
          width:'20px', height:'20px',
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
      <div style={{ textAlign: 'center', marginBottom: '6px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          color: '#1a4a8a',
          fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '13px',
          letterSpacing: '2px',
        }}>
          <span style={{color:'#8b5e00'}}>❧</span>
          {question.type}
          <span style={{
            background: '#2471a3',
            color: 'white',
            padding: '1px 8px',
            borderRadius: '10px',
            fontSize: '11px',
          }}>({question.typeDesc})</span>
          <span style={{color:'#8b5e00'}}>❧</span>
        </div>
        <div style={{
          fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '20px',
          color: '#1a1a1a', letterSpacing: '1px', marginTop: '2px',
          textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
        }}>
          {question.soal}
        </div>
        <div style={{
          width: '60px', height: '2px',
          background: 'linear-gradient(90deg, transparent, #8b5e00, transparent)',
          margin: '4px auto 0',
        }}/>
      </div>

      {/* TWO-PANEL LAYOUT: Team A | Options | Team B */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: '10px',
        alignItems: 'start',
      }}>
        {/* Team A Panel */}
        <TeamAnswerPanel
          team="A"
          color="#c0392b"
          glowColor="#ff4444"
          label="TIM A (MERAH)"
          icon="🦁"
          answers={question.options}
          selected={answerA}
          result={resultA}
          onAnswer={onAnswerA}
          locked={isRevealing || answerA >= 0}
        />

        {/* Center Options Column */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          minWidth: '200px',
        }}>
          {question.options.map((opt, i) => (
            <OptionLabel key={i} index={i} text={opt}
              highlightA={resultA !== null && answerA === i}
              highlightB={resultB !== null && answerB === i}
              correctReveal={isRevealing && i === question.answer}
              resultA={answerA === i ? resultA : null}
              resultB={answerB === i ? resultB : null}
            />
          ))}
        </div>

        {/* Team B Panel */}
        <TeamAnswerPanel
          team="B"
          color="#2471a3"
          glowColor="#4488ff"
          label="TIM B (BIRU)"
          icon="🦅"
          answers={question.options}
          selected={answerB}
          result={resultB}
          onAnswer={onAnswerB}
          locked={isRevealing || answerB >= 0}
          flipped
        />
      </div>

      {/* Result explanation */}
      {isRevealing && question.explanation && (
        <div style={{
          marginTop: '8px',
          background: 'rgba(0,80,0,0.08)',
          border: '1px solid rgba(0,120,0,0.2)',
          borderRadius: '6px',
          padding: '6px 12px',
          textAlign: 'center',
          fontSize: '12px',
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

function TeamAnswerPanel({ team, color, glowColor, label, icon, answers, selected, result, onAnswer, locked, flipped }) {
  const isWaiting = selected < 0;

  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}22, ${color}11)`,
      border: `2px solid ${result === 'correct' ? '#00cc00' : result === 'wrong' ? '#cc0000' : color}44`,
      borderRadius: '10px',
      padding: '8px',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      transition: 'all 0.3s',
      boxShadow: result === 'correct' ? `0 0 15px rgba(0,200,0,0.3)` :
                 result === 'wrong' ? `0 0 15px rgba(200,0,0,0.3)` : 'none',
    }}>
      {/* Team label */}
      <div style={{
        display: 'flex', alignItems: 'center',
        gap: '6px',
        justifyContent: flipped ? 'flex-end' : 'flex-start',
        marginBottom: '2px',
      }}>
        {!flipped && <span style={{fontSize:'16px'}}>{icon}</span>}
        <span style={{
          fontFamily:'Rajdhani', fontWeight:700, fontSize:'12px',
          color: color,
          letterSpacing: '1px',
        }}>{label}</span>
        {flipped && <span style={{fontSize:'16px'}}>{icon}</span>}
      </div>

      {/* Answer buttons */}
      {answers.map((_, i) => (
        <button
          key={i}
          onClick={() => !locked && onAnswer(i)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            justifyContent: flipped ? 'flex-end' : 'flex-start',
            padding: '6px 10px',
            background: selected === i
              ? (result === 'correct' ? 'rgba(0,180,0,0.3)' : result === 'wrong' ? 'rgba(180,0,0,0.3)' : `${color}44`)
              : 'rgba(255,255,255,0.4)',
            border: `1.5px solid ${selected === i ? (result === 'correct' ? '#00cc00' : result === 'wrong' ? '#cc0000' : color) : 'rgba(0,0,0,0.1)'}`,
            borderRadius: '6px',
            cursor: locked ? 'default' : 'pointer',
            fontFamily: 'Rajdhani',
            fontWeight: 600,
            fontSize: '13px',
            color: '#1a1a1a',
            transition: 'all 0.2s',
            opacity: locked && selected !== i ? 0.6 : 1,
            transform: selected === i ? 'scale(1.02)' : 'scale(1)',
          }}
        >
          {flipped ? (
            <>
              <span style={{opacity:0.6, fontSize:'11px'}}>{OPTION_LABELS[i]}</span>
              <div style={{
                background: OPTION_COLORS[i],
                color:'white', borderRadius:'4px',
                width:'20px', height:'20px',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'11px', fontWeight:700, flexShrink:0,
              }}>{OPTION_LABELS[i]}</div>
            </>
          ) : (
            <>
              <div style={{
                background: OPTION_COLORS[i],
                color:'white', borderRadius:'4px',
                width:'20px', height:'20px',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'11px', fontWeight:700, flexShrink:0,
              }}>{OPTION_LABELS[i]}</div>
              <span style={{opacity:0.6, fontSize:'11px'}}>{OPTION_LABELS[i]}</span>
            </>
          )}
        </button>
      ))}

      {/* Status */}
      <div style={{
        textAlign: 'center',
        fontSize: '11px',
        fontFamily: 'Rajdhani',
        fontWeight: 600,
        marginTop: '2px',
        color: result === 'correct' ? '#00aa00' :
               result === 'wrong' ? '#cc0000' :
               selected >= 0 ? '#888' : color,
        letterSpacing: '0.5px',
      }}>
        {result === 'correct' ? '✓ BENAR! +1 POIN' :
         result === 'wrong' ? '✗ SALAH!' :
         selected >= 0 ? '⏳ Menunggu...' :
         `⚡ Giliran Tim ${team}`}
      </div>
    </div>
  );
}

function OptionLabel({ index, text, highlightA, highlightB, correctReveal, resultA, resultB }) {
  const bgColor = correctReveal ? 'rgba(0,180,0,0.2)' : 'rgba(255,255,255,0.5)';
  const border = correctReveal ? '1.5px solid #00aa00' : '1.5px solid rgba(0,0,0,0.1)';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '7px 12px',
      background: bgColor,
      border: border,
      borderRadius: '8px',
      transition: 'all 0.3s',
      boxShadow: correctReveal ? '0 0 8px rgba(0,180,0,0.3)' : 'none',
    }}>
      <div style={{
        background: OPTION_COLORS[index],
        color: 'white',
        borderRadius: '5px',
        width: '24px', height: '24px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '12px', fontWeight: 700, flexShrink: 0,
      }}>{OPTION_LABELS[index]}</div>
      <span style={{
        fontFamily: 'Rajdhani', fontWeight: 600,
        fontSize: '14px', color: '#1a1a1a', flex: 1,
      }}>{text}</span>
      <div style={{ display:'flex', gap:'3px' }}>
        {highlightA && (
          <span style={{
            fontSize:'14px',
            filter: resultA === 'correct' ? 'none' : 'grayscale(100%) opacity(0.5)',
          }}>🦁</span>
        )}
        {highlightB && (
          <span style={{
            fontSize:'14px',
            filter: resultB === 'correct' ? 'none' : 'grayscale(100%) opacity(0.5)',
          }}>🦅</span>
        )}
        {correctReveal && <span style={{fontSize:'14px'}}>✅</span>}
      </div>
    </div>
  );
}

const OPTION_LABELS_export = OPTION_LABELS;
const OPTION_COLORS_export = OPTION_COLORS;
