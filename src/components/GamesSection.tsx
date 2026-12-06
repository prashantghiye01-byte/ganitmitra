import React, { useState, useEffect } from 'react';
import { Grade, Language } from '../types';
import { formatNum, translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { getRandomInt, shuffleArray } from '../utils/mathGenerators';
import { Gamepad2, RefreshCw, Trophy, Sparkles } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const GamesSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type GameType = 'balloon' | 'puzzle' | 'number_match' | 'memory';
  const [activeGame, setActiveGame] = useState<GameType>('balloon');

  // ----------------------------------------------------
  // GAME 1: Balloon Pop State
  // ----------------------------------------------------
  interface Balloon {
    id: number;
    val: number;
    color: string;
    leftPercent: number;
    speed: number;
  }
  const [balloonEq, setBalloonEq] = useState<{ expr: string; ans: number }>({ expr: '5 + 3', ans: 8 });
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [balloonScore, setBalloonScore] = useState<number>(0);

  const initBalloonRound = () => {
    const a = getRandomInt(2, 10);
    const b = getRandomInt(1, 10);
    const ans = a + b;
    setBalloonEq({ expr: `${formatNum(a, lang)} + ${formatNum(b, lang)}`, ans });

    const colors = ['bg-rose-500', 'bg-sky-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500'];
    const opts = shuffleArray([ans, ans + 2, Math.max(1, ans - 2), ans + 5, ans + 10]);

    const list: Balloon[] = opts.map((val, i) => ({
      id: i,
      val,
      color: colors[i % colors.length],
      leftPercent: 10 + i * 18,
      speed: 1,
    }));
    setBalloons(list);
  };

  useEffect(() => {
    if (activeGame === 'balloon') {
      initBalloonRound();
    }
  }, [activeGame]);

  const handlePopBalloon = (b: Balloon) => {
    soundFx.playPopSound();
    if (b.val === balloonEq.ans) {
      soundFx.playCorrectSound();
      setBalloonScore((prev) => prev + 10);
      onReward(10, 1);
      initBalloonRound();
    } else {
      soundFx.playWrongSound();
      setBalloons((prev) => prev.filter((item) => item.id !== b.id));
    }
  };

  // ----------------------------------------------------
  // GAME 2: Math Puzzle State (Fill missing operator or number)
  // ----------------------------------------------------
  interface Puzzle {
    num1: number;
    op: string; // '+', '-', '×'
    num2: number;
    res: number;
    missingType: 'num1' | 'op' | 'num2' | 'res';
  }
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [puzzleUserChoice, setPuzzleUserChoice] = useState<string | number | null>(null);
  const [isPuzzleRight, setIsPuzzleRight] = useState<boolean | null>(null);

  const initPuzzle = () => {
    const a = getRandomInt(2, 12);
    const b = getRandomInt(1, 10);
    const ops = ['+', '-', '×'];
    const op = ops[getRandomInt(0, ops.length - 1)];
    let res = a + b;
    if (op === '-') res = Math.max(1, a - b);
    if (op === '×') res = a * b;

    setPuzzle({ num1: a, op, num2: b, res, missingType: 'op' });
    setPuzzleUserChoice(null);
    setIsPuzzleRight(null);
  };

  useEffect(() => {
    if (activeGame === 'puzzle') {
      initPuzzle();
    }
  }, [activeGame]);

  const handleSolvePuzzle = (choice: string | number) => {
    if (!puzzle) return;
    setPuzzleUserChoice(choice);
    const isCorrect = String(choice) === puzzle.op;
    setIsPuzzleRight(isCorrect);

    if (isCorrect) {
      soundFx.playCorrectSound();
      onReward(10, 1);
    } else {
      soundFx.playWrongSound();
    }
  };

  // ----------------------------------------------------
  // GAME 3: Memory Flip Game State
  // ----------------------------------------------------
  interface Card {
    id: number;
    pairId: number;
    text: string;
    isFlipped: boolean;
    isMatched: boolean;
  }
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const initMemoryGame = () => {
    const pairs = [
      { id: 1, expr: '4 + 4', ans: '8' },
      { id: 2, expr: '10 - 3', ans: '7' },
      { id: 3, expr: '3 × 4', ans: '12' },
      { id: 4, expr: '15 ÷ 3', ans: '5' },
    ];

    const list: Card[] = [];
    let idCounter = 1;
    pairs.forEach((p) => {
      list.push({ id: idCounter++, pairId: p.id, text: p.expr, isFlipped: false, isMatched: false });
      list.push({ id: idCounter++, pairId: p.id, text: p.ans, isFlipped: false, isMatched: false });
    });

    setCards(shuffleArray(list));
    setFlippedIds([]);
  };

  useEffect(() => {
    if (activeGame === 'memory') {
      initMemoryGame();
    }
  }, [activeGame]);

  const handleFlipCard = (card: Card) => {
    if (card.isFlipped || card.isMatched || flippedIds.length >= 2) return;
    soundFx.playClickSound();

    const updated = cards.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c));
    setCards(updated);
    const newFlipped = [...flippedIds, card.id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      const first = updated.find((c) => c.id === newFlipped[0]);
      const second = updated.find((c) => c.id === newFlipped[1]);

      if (first && second && first.pairId === second.pairId) {
        soundFx.playCorrectSound();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.pairId === first.pairId ? { ...c, isMatched: true } : c))
          );
          setFlippedIds([]);
          onReward(10, 1);
        }, 500);
      } else {
        soundFx.playWrongSound();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (newFlipped.includes(c.id) ? { ...c, isFlipped: false } : c))
          );
          setFlippedIds([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-pink-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500 text-white flex items-center justify-center text-2xl shadow-md shadow-pink-500/20">
            🎮
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.games}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'गणिताचे आनंददायी खेळ - फुगे फोडा, कोडे व मेमरी' : 'Fun math mini-games - Balloon Pop, Puzzles & Memory'}
            </p>
          </div>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setActiveGame('balloon');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              activeGame === 'balloon' ? 'bg-pink-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🎈 {t.balloonPop}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setActiveGame('puzzle');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              activeGame === 'puzzle' ? 'bg-pink-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🧩 {t.mathPuzzle}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setActiveGame('memory');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              activeGame === 'memory' ? 'bg-pink-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🧠 {t.memoryGame}
          </button>
        </div>
      </div>

      {/* GAME 1: Balloon Pop */}
      {activeGame === 'balloon' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-pink-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase px-3 py-1 bg-pink-100 text-pink-800 rounded-full">
              {t.balloonPop}
            </span>
            <span className="text-sm font-bold text-pink-600">
              {t.score}: {formatNum(balloonScore, lang)}
            </span>
          </div>

          <div className="text-center py-2">
            <p className="text-xs font-bold text-slate-500 mb-1">
              {lang === 'mr' ? 'उत्ताराचा फुगा फोडा!' : 'Pop the balloon with the answer!'}
            </p>
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100">
              {balloonEq.expr} = ?
            </span>
          </div>

          {/* Floating Balloons Grid */}
          <div className="p-8 bg-sky-50 dark:bg-slate-800/80 rounded-3xl border-2 border-dashed border-sky-200 dark:border-slate-700 min-h-[220px] flex flex-wrap items-center justify-center gap-6">
            {balloons.map((b) => (
              <button
                key={b.id}
                onClick={() => handlePopBalloon(b)}
                className={`w-20 h-24 sm:w-24 sm:h-28 ${b.color} text-white font-black text-2xl sm:text-3xl rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 animate-bounce`}
                style={{ borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' }}
              >
                {formatNum(b.val, lang)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GAME 2: Math Puzzle */}
      {activeGame === 'puzzle' && puzzle && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-pink-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase px-3 py-1 bg-pink-100 text-pink-800 rounded-full">
              {t.mathPuzzle}
            </span>
            <button
              onClick={initPuzzle}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-pink-100 text-pink-700 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{lang === 'mr' ? 'नवीन कोडे' : 'Next Puzzle'}</span>
            </button>
          </div>

          <div className="text-center py-4">
            <p className="text-xs font-bold text-slate-500 mb-2">
              {lang === 'mr' ? 'रिकाम्या जागी योग्य चिन्ह (+, -, ×) निवडा:' : 'Select the correct operator (+, -, ×):'}
            </p>
            <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
              {formatNum(puzzle.num1, lang)}{' '}
              <span className="text-pink-600 underline px-2">
                {puzzleUserChoice !== null ? puzzleUserChoice : '?'}
              </span>{' '}
              {formatNum(puzzle.num2, lang)} = {formatNum(puzzle.res, lang)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            {['+', '-', '×'].map((op) => (
              <button
                key={op}
                disabled={puzzleUserChoice !== null}
                onClick={() => handleSolvePuzzle(op)}
                className="py-4 px-4 text-3xl font-black bg-pink-50 dark:bg-slate-800 hover:bg-pink-100 border-2 border-pink-200 dark:border-slate-700 text-pink-900 dark:text-pink-300 rounded-2xl transition-all hover:scale-105"
              >
                {op}
              </button>
            ))}
          </div>

          {isPuzzleRight !== null && (
            <div
              className={`p-4 rounded-2xl text-center text-base font-bold ${
                isPuzzleRight
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              {isPuzzleRight ? (
                <span>🎉 {t.correct} (+10 🪙)</span>
              ) : (
                <span>❌ {t.incorrect}</span>
              )}
            </div>
          )}
        </div>
      )}

      {/* GAME 3: Memory Game */}
      {activeGame === 'memory' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-pink-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase px-3 py-1 bg-pink-100 text-pink-800 rounded-full">
              {t.memoryGame}
            </span>
            <button
              onClick={initMemoryGame}
              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-pink-100 text-pink-700 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{lang === 'mr' ? 'रिसेट करा' : 'Reset Game'}</span>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
            {cards.map((c) => (
              <button
                key={c.id}
                onClick={() => handleFlipCard(c)}
                className={`h-24 rounded-2xl font-black text-xl sm:text-2xl transition-all duration-300 transform ${
                  c.isFlipped || c.isMatched
                    ? 'bg-pink-500 text-white rotate-0 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 border-2 border-pink-200 dark:border-slate-700 text-transparent hover:border-pink-400'
                }`}
              >
                {c.isFlipped || c.isMatched ? c.text : '❓'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
