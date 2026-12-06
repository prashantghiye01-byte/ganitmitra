import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { translations } from '../utils/translations';
import { soundFx } from '../utils/soundEffects';
import { Award, Printer, Sparkles, CheckCircle2 } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: Language;
}

export const CertificateView: React.FC<Props> = ({ profile, lang }) => {
  const t = translations[lang];

  const [studentName, setStudentName] = useState<string>(profile.name);
  const [schoolName, setSchoolName] = useState<string>(profile.schoolName);
  const todayStr = new Date().toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    soundFx.playClickSound();
    window.print();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-amber-200 dark:border-slate-800 shadow-sm print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center text-2xl shadow-md shadow-amber-600/20">
            📜
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{t.certificate}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'mr' ? 'विशेष प्राविण्य प्रमाणपत्र प्रिंट / डाउनलोड करा' : 'Printable Math Excellence Certificate'}
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-sm rounded-2xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
        >
          <Printer className="w-5 h-5" />
          <span>{t.printCertificate}</span>
        </button>
      </div>

      {/* Editable Name Input Form (Print Hidden) */}
      <div className="p-4 bg-amber-50/60 dark:bg-slate-800 rounded-2xl border border-amber-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-3 print:hidden">
        <div className="flex-1 w-full">
          <label className="text-xs font-bold text-amber-900 dark:text-amber-300 block mb-1">
            {lang === 'mr' ? 'प्रमाणपत्रावरील नाव:' : 'Certificate Name:'}
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-amber-300 rounded-xl font-bold text-sm"
          />
        </div>

        <div className="flex-1 w-full">
          <label className="text-xs font-bold text-amber-900 dark:text-amber-300 block mb-1">
            {t.schoolName}:
          </label>
          <input
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-slate-900 border border-amber-300 rounded-xl font-bold text-sm"
          />
        </div>
      </div>

      {/* Printable Certificate Template Container */}
      <div className="bg-amber-50/30 p-4 sm:p-8 rounded-3xl border-4 border-amber-400 shadow-2xl print:p-0 print:border-none print:shadow-none print:bg-white">
        <div className="relative bg-white p-8 sm:p-14 rounded-2xl border-8 border-double border-amber-500/80 text-center space-y-6 shadow-inner print:border-8 print:border-amber-600">
          {/* Corner Ornaments */}
          <div className="absolute top-3 left-3 text-2xl text-amber-500 pointer-events-none">⚜️</div>
          <div className="absolute top-3 right-3 text-2xl text-amber-500 pointer-events-none">⚜️</div>
          <div className="absolute bottom-3 left-3 text-2xl text-amber-500 pointer-events-none">⚜️</div>
          <div className="absolute bottom-3 right-3 text-2xl text-amber-500 pointer-events-none">⚜️</div>

          {/* Logo Header */}
          <div className="space-y-2">
            <span className="text-5xl">📐</span>
            <p className="text-xs font-black uppercase tracking-widest text-amber-700">
              {t.appName} - {profile.grade === 2 ? t.grade2 : t.grade3}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-900 tracking-tight">
              {t.certificateTitle}
            </h1>
            <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              MATH EXCELLENCE CERTIFICATE
            </p>
          </div>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto" />

          {/* Award Text */}
          <div className="space-y-4 max-w-xl mx-auto">
            <p className="text-sm text-slate-600 font-medium italic">{t.certificateSubtitle}</p>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 border-b-2 border-amber-400 pb-2 inline-block px-8">
              {studentName}
            </h2>

            <p className="text-sm font-semibold text-slate-700">{schoolName}</p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
              {t.certificateBody}
            </p>
          </div>

          {/* Badge Stamp & Signatures */}
          <div className="pt-8 flex items-center justify-between gap-4 border-t border-amber-200">
            <div className="text-left space-y-1">
              <p className="text-xs font-bold text-slate-500">{lang === 'mr' ? 'दिनांक' : 'Date'}:</p>
              <p className="text-sm font-extrabold text-slate-800">{todayStr}</p>
            </div>

            {/* Gold Seal */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-500 via-amber-400 to-yellow-300 p-1 shadow-lg flex items-center justify-center text-center text-amber-950 font-black text-[10px] uppercase">
              <div className="w-full h-full rounded-full border-2 border-dashed border-amber-800 flex flex-col items-center justify-center p-1">
                <span>⭐ MATH ⭐</span>
                <span className="text-xs">CHAMP</span>
              </div>
            </div>

            <div className="text-right space-y-1">
              <p className="text-xs font-bold text-slate-500">{lang === 'mr' ? 'सही (मार्गदर्शक)' : 'Signature'}:</p>
              <p className="text-sm font-black text-amber-800 italic">गणित मित्र टीम</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
