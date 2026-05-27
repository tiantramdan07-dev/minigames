import React, { useState, useEffect, useCallback, useRef } from 'react';
import Scoreboard from './components/Scoreboard';
import Arena from './components/Arena';
import QuestionPanel from './components/QuestionPanel';
import VictoryScreen from './components/VictoryScreen';
import StartScreen from './components/StartScreen';
import { questionBank, WINNING_SCORE, QUESTION_TIME } from './data/questions';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const REVEAL_DURATION = 2200; // ms to show result before next question

export default function App() {
  const [gameState, setGameState] = useState('start'); // 'start' | 'playing' | 'victory'
  const [teamNames, setTeamNames] = useState({ A: 'Tim Merah', B: 'Tim Biru' });

  // Scores
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  // Question queue
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);

  // Per-round answers: -1 = not answered yet
  const [answerA, setAnswerA] = useState(-1);
  const [answerB, setAnswerB] = useState(-1);
  const [resultA, setResultA] = useState(null); // null | 'correct' | 'wrong'
  const [resultB, setResultB] = useState(null);
  const [isRevealing, setIsRevealing] = useState(false);

  // Timer
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const timerRef = useRef(null);
  const revealTimerRef = useRef(null);

  // Rope position: negative = A winning, positive = B winning
  const [ropePosition, setRopePosition] = useState(0);
  // Anim state for characters
  const [animState, setAnimState] = useState({ A: 'idle', B: 'idle' });

  // Winner
  const [winner, setWinner] = useState(null);
  const [totalAnswered, setTotalAnswered] = useState(0);

  const currentQuestion = questions[qIndex] || null;

  // Flash state
  const [flashClass, setFlashClass] = useState('');

  // Keyboard handler for Team A (keys 1,2,3,4)
  const handleKeyDown = useCallback((e) => {
    if (gameState !== 'playing' || isRevealing) return;
    const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (keyMap[e.key] !== undefined && answerA === -1) {
      handleAnswerA(keyMap[e.key]);
    }
  }, [gameState, isRevealing, answerA]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Start game
  function startGame(nameA, nameB) {
    setTeamNames({ A: nameA, B: nameB });
    const shuffled = shuffleArray(questionBank);
    setQuestions(shuffled);
    setQIndex(0);
    setScoreA(0);
    setScoreB(0);
    setRopePosition(0);
    setAnimState({ A: 'idle', B: 'idle' });
    setAnswerA(-1);
    setAnswerB(-1);
    setResultA(null);
    setResultB(null);
    setIsRevealing(false);
    setWinner(null);
    setTotalAnswered(0);
    setTimeLeft(QUESTION_TIME);
    setGameState('playing');
  }

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing' || isRevealing) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          triggerReveal(answerA, answerB, true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [gameState, isRevealing, qIndex]);

  // When both teams have answered, trigger reveal
  useEffect(() => {
    if (gameState !== 'playing' || isRevealing) return;
    if (answerA >= 0 && answerB >= 0) {
      clearInterval(timerRef.current);
      triggerReveal(answerA, answerB, false);
    }
  }, [answerA, answerB]);

  function triggerReveal(selA, selB, timeout) {
    if (!currentQuestion) return;
    setIsRevealing(true);

    const correctIdx = currentQuestion.answer;
    const aCorrect = selA >= 0 && selA === correctIdx;
    const bCorrect = selB >= 0 && selB === correctIdx;

    setResultA(selA >= 0 ? (aCorrect ? 'correct' : 'wrong') : 'wrong');
    setResultB(selB >= 0 ? (bCorrect ? 'correct' : 'wrong') : 'wrong');

    // Update scores and rope
    let newScoreA = scoreA;
    let newScoreB = scoreB;
    let newRope = ropePosition;

    if (aCorrect) { newScoreA += 1; newRope -= 1; }
    if (bCorrect) { newScoreB += 1; newRope += 1; }

    // Clamp rope
    newRope = Math.max(-5, Math.min(5, newRope));

    setScoreA(newScoreA);
    setScoreB(newScoreB);
    setRopePosition(newRope);
    setTotalAnswered(p => p + 1);

    // Anim state
    setAnimState({
      A: aCorrect ? 'pulling' : (selA < 0 ? 'idle' : 'stumbling'),
      B: bCorrect ? 'pulling' : (selB < 0 ? 'idle' : 'stumbling'),
    });

    // Flash
    if (aCorrect && bCorrect) setFlashClass('');
    else if (aCorrect) setFlashClass('screen-flash-correct');
    else if (bCorrect) setFlashClass('');

    // Check win condition
    const checkWin = (scoreVal, team) => {
      if (scoreVal >= WINNING_SCORE) {
        setTimeout(() => {
          setWinner(team);
          setGameState('victory');
        }, REVEAL_DURATION);
        return true;
      }
      return false;
    };

    if (!checkWin(newScoreA, 'A') && !checkWin(newScoreB, 'B')) {
      // Advance to next question after delay
      revealTimerRef.current = setTimeout(() => {
        nextQuestion();
      }, REVEAL_DURATION);
    }
  }

  function nextQuestion() {
    setQIndex(i => i + 1);
    setAnswerA(-1);
    setAnswerB(-1);
    setResultA(null);
    setResultB(null);
    setIsRevealing(false);
    setAnimState({ A: 'idle', B: 'idle' });
    setTimeLeft(QUESTION_TIME);
    setFlashClass('');
  }

  // If questions run out, loop
  useEffect(() => {
    if (gameState === 'playing' && questions.length > 0 && qIndex >= questions.length) {
      setQIndex(0);
      setQuestions(q => shuffleArray(q));
    }
  }, [qIndex, questions.length, gameState]);

  function handleAnswerA(idx) {
    if (isRevealing || answerA >= 0) return;
    setAnswerA(idx);
  }

  function handleAnswerB(idx) {
    if (isRevealing || answerB >= 0) return;
    setAnswerB(idx);
  }

  if (gameState === 'start') {
    return <StartScreen onStart={startGame} />;
  }

  return (
    <div className={flashClass} style={{
      width: '100vw', height: '100vh',
      display: 'flex', flexDirection: 'column',
      background: '#1a0a00',
      overflow: 'hidden',
      transition: 'background 0.1s',
    }}>
      {/* Scoreboard */}
      <Scoreboard
        scoreA={scoreA}
        scoreB={scoreB}
        timeLeft={timeLeft}
        winningScore={WINNING_SCORE}
        activeTeam={answerA < 0 && answerB >= 0 ? 'A' : answerB < 0 && answerA >= 0 ? 'B' : null}
      />

      {/* Arena */}
      <Arena
        ropePosition={ropePosition}
        lastScored={resultA === 'correct' ? 'A' : resultB === 'correct' ? 'B' : null}
        animState={animState}
      />

      {/* Question panel */}
      <QuestionPanel
        question={currentQuestion}
        answerA={answerA}
        answerB={answerB}
        onAnswerA={handleAnswerA}
        onAnswerB={handleAnswerB}
        resultA={resultA}
        resultB={resultB}
        isRevealing={isRevealing}
        timeLeft={timeLeft}
      />

      {/* Keyboard hint overlay */}
      {!isRevealing && (answerA < 0) && (
        <div style={{
          position: 'absolute', bottom: '220px', left: '20px',
          background: 'rgba(192,57,43,0.85)',
          border: '1px solid #ff4444',
          borderRadius: '8px',
          padding: '6px 12px',
          color: 'white',
          fontFamily: 'Rajdhani', fontSize: '11px', fontWeight: 600,
          letterSpacing: '1px',
          pointerEvents: 'none',
        }}>
          🦁 Tim A: Tekan 1 / 2 / 3 / 4
        </div>
      )}

      {/* Victory overlay */}
      {gameState === 'victory' && winner && (
        <VictoryScreen
          winner={winner}
          scoreA={scoreA}
          scoreB={scoreB}
          totalQuestions={totalAnswered}
          onRestart={() => setGameState('start')}
        />
      )}
    </div>
  );
}
