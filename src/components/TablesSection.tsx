import React, { useState } from 'react';
import { Grade, Language } from '../types';
import { formatNum, translations, toMarathiDigits } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { getRandomInt } from '../utils/mathGenerators';
import { Volume2, Play, CheckCircle2, RotateCcw } from 'lucide-react';

interface Props {
  grade: Grade;
  lang: Language;
  onReward: (coins: number, stars: number) => void;
}

export const TablesSection: React.FC<Props> = ({ grade, lang, onReward }) => {
  const t = translations[lang];

  type Mode = 'learn' | 'test';
  const [mode, setMode] = useState<Mode>('learn');

  // Selected table in learn mode
  const [selectedTable, setSelectedTable] = useState<number>(2);

  // Table Test State
  interface TableQ {
    table: number;
    multiplier: number;
    correct: number;
    options: number[];
  }
  const [testQ, setTestQ] = useState<TableQ | null>(null);
  const [testScore, setTestScore] = useState<number>(0);
  const [testCount, setTestCount] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startTest = () => {
    setTestScore(0);
    setTestCount(1);
    generateNextTestQ();
  };

  const generateNextTestQ = () => {
    const table = selectedTable;
    const mult = getRandomInt(1, 10);
    const ans = table * mult;

    const w1 = ans + table;
    const w2 = Math.max(1, ans - table);
    const w3 = ans + getRandomInt(1, 5);
    const opts = Array.from(new Set([ans, w1, w2, w3])).slice(0, 4);
    while (opts.length < 4) {
      opts.push(ans + opts.length + 1);
    }

    setTestQ({ table, multiplier: mult, correct: ans, options: opts });
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const handleTestAnswer = (opt: number) => {
    if (!testQ) return;
    setSelectedOpt(opt);
    const correct = opt === testQ.correct;
    setIsCorrect(correct);

    if (correct) {
      soundFx.playCorrectSound();
      setTestScore((prev) => prev + 1);
      onReward(5, 1);
    } else {
      soundFx.playWrongSound();
    }

    setTimeout(() => {
      if (testCount < 10) {
        setTestCount((prev) => prev + 1);
        generateNextTestQ();
      } else {
        soundFx.playApplause();
      }
    }, 1200);
  };

  const playFullTableAudio = () => {
    let text = '';
    for (let i = 1; i <= 10; i++) {
      if (lang === 'mr') {
        text += `${toMarathiDigits(selectedTable)} गुणिला ${toMarathiDigits(i)} बरोबर ${toMarathiDigits(
          selectedTable * i
        )}. `;
      } else {
        text += `${selectedTable} times ${i} equals ${selectedTable * i}. `;
      }
    }
    soundFx.speak(text, lang);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-teal-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center text-2xl shadow-md shadow-teal-500/20">
            📚
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.tables}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? '२ ते २० पाढे, ऐकून शिका व पाढ्यांची टेस्ट घ्या' : 'Tables 2 to 20, listen & take test'}
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('learn');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'learn' ? 'bg-teal-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🔊 {t.listenAndLearn}
          </button>
          <button
            onClick={() => {
              soundFx.playClickSound();
              setMode('test');
              startTest();
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'test' ? 'bg-teal-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📝 {t.tableTest}
          </button>
        </div>
      </div>

      {/* Mode 1: Learn & Recite Table */}
      {mode === 'learn' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-teal-100 dark:border-slate-800 shadow-lg space-y-6">
          {/* Table Selector Grid */}
          <div>
            <span className="text-xs font-bold uppercase text-slate-400 block mb-2 text-center">
              {lang === 'mr' ? 'पाढा निवडा (Select Table):' : 'Select Table:'}
            </span>
            <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
              {Array.from({ length: 19 }, (_, i) => i + 2).map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    soundFx.playClickSound();
                    setSelectedTable(num);
                  }}
                  className={`w-11 h-11 rounded-2xl font-black text-base border-2 transition-all ${
                    selectedTable === num
                      ? 'bg-teal-500 border-teal-600 text-white shadow-md scale-110'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-teal-100'
                  }`}
                >
                  {formatNum(num, lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Active Table Card */}
          <div className="p-6 bg-gradient-to-b from-teal-50 to-emerald-50 dark:from-slate-800 dark:to-slate-800/80 rounded-3xl border border-teal-200 dark:border-slate-700 max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-teal-200 dark:border-slate-700">
              <div>
                <h3 className="text-2xl font-black text-teal-800 dark:text-teal-300">
                  {formatNum(selectedTable, lang)} {lang === 'mr' ? 'चा पाढा' : 'Table'}
                </h3>
              </div>

              <button
                onClick={playFullTableAudio}
                className="px-3.5 py-2 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{lang === 'mr' ? 'पूर्ण पाढा ऐका' : 'Play Full Table'}</span>
              </button>
            </div>

            <div className="space-y-2">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((row) => (
                <div
                  key={row}
                  onClick={() => {
                    const text =
                      lang === 'mr'
                        ? `${toMarathiDigits(selectedTable)} गुणिला ${toMarathiDigits(row)} बरोबर ${toMarathiDigits(
                            selectedTable * row
                          )}`
                        : `${selectedTable} times ${row} equals ${selectedTable * row}`;
                    soundFx.speak(text, lang);
                  }}
                  className="cursor-pointer p-3 bg-white dark:bg-slate-800 hover:bg-teal-100 dark:hover:bg-slate-700 rounded-2xl border border-teal-100 dark:border-slate-700 flex items-center justify-between font-mono font-bold text-lg text-slate-800 dark:text-slate-100 transition-colors"
                >
                  <span>
                    {formatNum(selectedTable, lang)} × {formatNum(row, lang)}
                  </span>
                  <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xl">
                    = {formatNum(selectedTable * row, lang)}
                  </span>
                  <Volume2 className="w-4 h-4 text-teal-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Table Test */}
      {mode === 'test' && testQ && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-teal-100 dark:border-slate-800 shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase px-3 py-1 bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 rounded-full">
              {formatNum(selectedTable, lang)} {lang === 'mr' ? 'च्या पाढ्याची टेस्ट' : 'Table Test'} ({formatNum(testCount, lang)}/१०)
            </span>
            <span className="text-sm font-bold text-teal-600">
              {t.score}: {formatNum(testScore, lang)}
            </span>
          </div>

          {testCount <= 10 ? (
            <>
              <div className="text-center py-4">
                <span className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-wider">
                  {formatNum(testQ.table, lang)} × {formatNum(testQ.multiplier, lang)} = ?
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
                {testQ.options.map((opt, idx) => {
                  const isSel = selectedOpt === opt;
                  let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-800 hover:bg-teal-50';
                  if (isSel) {
                    btnStyle = isCorrect
                      ? 'bg-emerald-500 border-emerald-600 text-white shadow-lg'
                      : 'bg-rose-500 border-rose-600 text-white shadow-lg';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedOpt !== null}
                      onClick={() => handleTestAnswer(opt)}
                      className={`py-4 px-4 text-2xl font-black rounded-2xl border-2 transition-all hover:scale-105 ${btnStyle}`}
                    >
                      {formatNum(opt, lang)}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="p-8 text-center space-y-4">
              <div className="text-5xl">🏆</div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">{t.congratulations}</h2>
              <p className="text-xl font-bold text-teal-600">
                {lang === 'mr'
                  ? `तुम्हाला १० पैकी ${formatNum(testScore, lang)} गुण मिळाले!`
                  : `You scored ${testScore} out of 10!`}
              </p>
              <button
                onClick={startTest}
                className="px-6 py-3 bg-teal-500 text-white font-black rounded-2xl shadow-md inline-flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <RotateCcw className="w-5 h-5" />
                <span>{lang === 'mr' ? 'पुन्हा टेस्ट द्या' : 'Retake Test'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
