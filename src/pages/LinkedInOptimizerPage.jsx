import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { optimizeLinkedInProfile } from '../gemini';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from '../components/ui/LanguageSwitcher';
import { SEO_ROLE_PAGES } from '../constants/seoRolePages';
import {
  Sparkles, Upload, FileText, Copy, Check, ArrowRight,
  Search, Target, Loader2, AlertTriangle, X, CheckCircle2, Lock
} from 'lucide-react';

const UI_TO_PROMPT_LANG = { en: 'English', uk: 'Ukrainian', de: 'German', it: 'Italian' };
const DAILY_GUEST_LIMIT = 3;

const COPY = {
  en: {
    badge: 'Free Tool · No Sign-Up Required',
    h1: 'Free LinkedIn Profile Optimizer & Recruiter SEO Audit',
    lead: 'Upload your LinkedIn "Save to PDF" export or paste your Headline and About section to get an instant Recruiter Score (0–100), 3 searchable headlines, and a high-converting About rewrite.',
    targetRoleLabel: 'Target Role / Job Title',
    targetRolePlaceholder: 'e.g. Senior Product Manager, Backend Developer (Go / PostgreSQL)',
    uploadPdf: 'Upload LinkedIn PDF (optional, max 5MB)',
    uploadHint: 'LinkedIn Profile → More → Save to PDF',
    headlineLabel: 'Current LinkedIn Headline',
    headlinePlaceholder: 'e.g. Software Engineer at Acme | Building web apps',
    aboutLabel: 'Current About / Summary Section',
    aboutPlaceholder: 'Paste your LinkedIn About text here (optional if you uploaded your LinkedIn PDF)...',
    jdLabel: 'Target Job Description (Optional)',
    jdPlaceholder: 'Paste a job description to extract exact recruiter search keywords...',
    runBtn: 'Optimize My LinkedIn Profile — Free',
    running: 'Auditing profile for Recruiter Search...',
    errNeedInput: 'Upload your LinkedIn PDF or paste your Headline / About text (min 30 chars).',
    errPdfTooBig: 'PDF file must be under 5MB.',
    errLimit: 'Daily free guest limit (3 scans) reached. Sign in free for unlimited LinkedIn & CV checks!',
    errGeneric: 'AI optimizer is busy right now. Please try again in a few seconds.',
    scoreLabel: 'LinkedIn Recruiter Score',
    headlineScore: 'Headline SEO',
    keywordsScore: 'Search Keywords',
    aboutScore: 'About Hook',
    headlinesTitle: '3 Recruiter-Searchable Headlines (≤ 220 chars)',
    aboutTitle: 'Rewritten About Section (Strong 2-Line Hook)',
    aboutHint: 'First 2 lines are crafted to hook recruiters before "...see more".',
    keywordsTitle: 'Missing Recruiter Search Keywords',
    copyAllKeywords: 'Copy All',
    fixesTitle: 'Top 3 Quick Profile Fixes',
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    ctaTitle: 'Now match your CV & Cover Letter to this role',
    ctaDesc: 'Import your LinkedIn PDF straight into our 10-section A4 CV Maker, run an ATS keyword scan, and generate tailored cover letters.',
    ctaBtn: 'Open AI-Letter Workspace (Free) →',
    guideTitle: 'How Recruiters Find Candidates on LinkedIn Search',
    guideP: 'LinkedIn Recruiter weighs your Headline, current/past titles, Skills tags, and the first 2 lines of your About section heavily when ranking search results. Replacing vague slogans with exact role keywords and quantified impact multiplies inbound recruiter messages.',
    faqs: [
      { q: 'How do I export my LinkedIn profile as a PDF?', a: 'Open your LinkedIn profile, click the "More" button (near "Open to" / "Add profile section"), and choose "Save to PDF". Upload that file directly here.' },
      { q: 'Is the LinkedIn Profile Optimizer free without registration?', a: 'Yes — guests can run up to 3 profile audits per day with zero sign-up, and signed-in users get unlimited access.' },
      { q: 'Does AI invent fake metrics or skills in my About section?', a: 'Never. Where specific figures are missing from your profile, the optimizer inserts clear [X%] or [N] placeholders so you only fill real results.' },
    ],
  },
  uk: {
    badge: 'Безкоштовно · Без реєстрації',
    h1: 'Безкоштовна оптимізація профілю LinkedIn для пошуку рекрутерів',
    lead: 'Завантажте PDF-експорт профілю з LinkedIn або вставте Headline і текст «About», щоб отримати оцінку видимості (0–100), 3 сильні заголовки та оновлений опис профілю.',
    targetRoleLabel: 'Цільова посада',
    targetRolePlaceholder: 'напр. Senior Product Manager, Backend Developer (Node.js / PostgreSQL)',
    uploadPdf: 'Завантажити LinkedIn PDF (опційно, до 5 МБ)',
    uploadHint: 'Профіль LinkedIn → Ще (More) → Зберегти як PDF',
    headlineLabel: 'Поточний заголовок (Headline)',
    headlinePlaceholder: 'напр. Software Engineer | React & TypeScript',
    aboutLabel: 'Поточний розділ «Про себе» (About)',
    aboutPlaceholder: 'Вставте текст із розділу About у LinkedIn (не обов’язково, якщо завантажили PDF)...',
    jdLabel: 'Текст цільової вакансії (необов’язково)',
    jdPlaceholder: 'Вставте вакансію, щоб підтягнути точні ключові слова для пошуку рекрутерів...',
    runBtn: 'Оптимізувати профіль LinkedIn — Безкоштовно',
    running: 'Аналізуємо профіль під пошук рекрутерів...',
    errNeedInput: 'Завантажте LinkedIn PDF або вставте Headline / текст «Про себе» (від 30 символів).',
    errPdfTooBig: 'Файл PDF має бути меншим за 5 МБ.',
    errLimit: 'Вичерпано денний ліміт для гостей (3 перевірки). Увійдіть безкоштовно, щоб зняти обмеження!',
    errGeneric: 'ШІ-оптимізатор зараз перевантажений. Спробуйте ще раз за кілька секунд.',
    scoreLabel: 'Оцінка видимості для рекрутерів',
    headlineScore: 'SEO заголовка',
    keywordsScore: 'Ключові слова',
    aboutScore: 'Сила About',
    headlinesTitle: '3 варіанти Headline для пошуку рекрутерів (до 220 символів)',
    aboutTitle: 'Оновлений текст «About» (з сильним початком)',
    aboutHint: 'Перші 2 рядки написані так, щоб зачепити рекрутера до кнопки «...ще».',
    keywordsTitle: 'Пропущені ключові слова для пошуку',
    copyAllKeywords: 'Копіювати всі',
    fixesTitle: 'Топ-3 швидкі правки профілю',
    copyBtn: 'Копіювати',
    copiedBtn: 'Скопійовано!',
    ctaTitle: 'Підготуйте резюме та супровідний лист під цю ж роль',
    ctaDesc: 'Імпортуйте ваш LinkedIn PDF у наш 10-секційний CV Maker, перевірте ATS-бал і створіть персоналізований супровідний лист.',
    ctaBtn: 'Перейти в кабінет AI-Letter (Безкоштовно) →',
    guideTitle: 'Як працює пошук кандидатів у LinkedIn Recruiter',
    guideP: 'Алгоритм LinkedIn Recruiter насамперед індексує заголовок (Headline), назви посад, навички та перші два рядки блоку «About». Заміна загальних фраз на точні ключові слова стеку й реальні цифри помітно збільшує кількість вхідних пропозицій.',
    faqs: [
      { q: 'Як зберегти свій профіль LinkedIn у PDF?', a: 'Відкрийте власний профіль у LinkedIn, натисніть кнопку «Ще» (More) біля заголовка та виберіть «Зберегти в PDF» (Save to PDF). Потім завантажте файл сюди.' },
      { q: 'Чи справді це безкоштовно без реєстрації?', a: 'Так, без входу доступно до 3 аудитів на день, а після безкоштовної реєстрації обмеження знімаються.' },
      { q: 'Чи вигадує ШІ неіснуючі цифри та досвід?', a: 'Ніколи. Там, де в профілі бракує вимірюваних показників, ШІ ставить зрозумілі заповнювачі [X%], щоб ви вписали лише реальні результати.' },
    ],
  },
  de: {
    badge: 'Kostenlos · Ohne Anmeldung',
    h1: 'Kostenloser LinkedIn-Profil-Optimizer & Recruiter-SEO-Check',
    lead: 'Laden Sie Ihr LinkedIn-Profil als PDF hoch oder fügen Sie Headline und „Info“-Text ein: Sie erhalten Ihren Recruiter-Score (0–100), 3 suchoptimierte Headlines und ein starkes Info-Profil.',
    targetRoleLabel: 'Zielposition / Jobtitel',
    targetRolePlaceholder: 'z. B. Senior Product Manager, Backend-Entwickler (Go / PostgreSQL)',
    uploadPdf: 'LinkedIn-PDF hochladen (optional, max. 5 MB)',
    uploadHint: 'LinkedIn-Profil → Mehr → Als PDF speichern',
    headlineLabel: 'Aktueller Profilslogan (Headline)',
    headlinePlaceholder: 'z. B. Software Engineer bei Acme | Web-Entwicklung',
    aboutLabel: 'Aktueller Abschnitt „Info“ (About)',
    aboutPlaceholder: 'Fügen Sie Ihren LinkedIn-Info-Text hier ein (optional bei PDF-Upload)...',
    jdLabel: 'Ziel-Stellenanzeige (Optional)',
    jdPlaceholder: 'Stellenanzeige einfügen, um exakte Recruiter-Suchbegriffe zu übernehmen...',
    runBtn: 'LinkedIn-Profil kostenlos optimieren',
    running: 'Prüfe Profil auf Recruiter-Sichtbarkeit...',
    errNeedInput: 'Bitte laden Sie Ihr LinkedIn-PDF hoch oder geben Sie mindestens 30 Zeichen Text ein.',
    errPdfTooBig: 'Die PDF-Datei darf maximal 5 MB groß sein.',
    errLimit: 'Tageslimit für Gäste (3 Checks) erreicht. Kostenlos anmelden für unbegrenzte Analysen!',
    errGeneric: 'Der KI-Dienst ist kurzzeitig ausgelastet. Bitte versuchen Sie es gleich erneut.',
    scoreLabel: 'LinkedIn Recruiter Score',
    headlineScore: 'Headline-SEO',
    keywordsScore: 'Such-Keywords',
    aboutScore: 'Info-Qualität',
    headlinesTitle: '3 suchoptimierte Headlines (≤ 220 Zeichen)',
    aboutTitle: 'Überarbeiteter „Info“-Text (starke erste 2 Zeilen)',
    aboutHint: 'Die ersten zwei Zeilen fesseln Recruiter noch vor „...mehr anzeigen“.',
    keywordsTitle: 'Fehlende Recruiter-Suchbegriffe',
    copyAllKeywords: 'Alle kopieren',
    fixesTitle: 'Top 3 schnelle Profil-Verbesserungen',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert!',
    ctaTitle: 'Jetzt Lebenslauf & Anschreiben passend zur Zielrolle erstellen',
    ctaDesc: 'Importieren Sie Ihr LinkedIn-PDF direkt in unseren Lebenslauf-Editor, prüfen Sie Ihren ATS-Score und generieren Sie ein Anschreiben.',
    ctaBtn: 'Kostenlos im Dashboard starten →',
    guideTitle: 'Wie Recruiter in LinkedIn nach passenden Kandidaten suchen',
    guideP: 'LinkedIn Recruiter gewichtet besonders Ihren Profilslogan (Headline), Jobtitel, Kenntnisse und die ersten Zeilen im Info-Bereich. Präzise Fachbegriffe und konkrete Ergebnisse erhöhen Ihre Sichtbarkeit deutlich.',
    faqs: [
      { q: 'Wie exportiere ich mein LinkedIn-Profil als PDF?', a: 'Öffnen Sie Ihr LinkedIn-Profil, klicken Sie neben dem Profilkopf auf „Mehr“ und wählen Sie „Als PDF speichern“. Laden Sie die Datei hier hoch.' },
      { q: 'Ist der LinkedIn-Optimizer ohne Registrierung kostenlos?', a: 'Ja, Gäste können bis zu 3 Profil-Checks pro Tag ohne Anmeldung durchführen; registrierte Nutzer haben unbegrenzten Zugriff.' },
      { q: 'Erfindet die KI falsche Zahlen im Text?', a: 'Niemals. Fehlen Kennzahlen im Ausgangstext, setzt das Tool Platzhalter wie [X %] ein, damit Ihre Angaben stets wahrheitsgemäß bleiben.' },
    ],
  },
  it: {
    badge: 'Gratuito · Senza Registrazione',
    h1: 'Ottimizzatore Profilo LinkedIn Gratuito & Audit SEO Recruiter',
    lead: 'Carica il PDF del tuo profilo LinkedIn o incolla Sommario e Informazioni per ottenere il punteggio di visibilità (0–100), 3 headline cercate dai recruiter e una bio riscritta.',
    targetRoleLabel: 'Ruolo Obiettivo',
    targetRolePlaceholder: 'es. Product Manager, Sviluppatore Backend (Java / AWS)',
    uploadPdf: 'Carica PDF LinkedIn (opzionale, max 5 MB)',
    uploadHint: 'Profilo LinkedIn → Altro → Salva come PDF',
    headlineLabel: 'Sommario Attuale (Headline)',
    headlinePlaceholder: 'es. Software Engineer presso Acme | Applicazioni web',
    aboutLabel: 'Sezione Informazioni Attuale (About)',
    aboutPlaceholder: 'Incolla qui il testo della tua sezione Informazioni (opzionale se carichi il PDF)...',
    jdLabel: 'Offerta di Lavoro Target (Opzionale)',
    jdPlaceholder: "Incolla un annuncio per estrarre le parole chiave esatte usate dai recruiter...",
    runBtn: 'Ottimizza Profilo LinkedIn — Gratis',
    running: 'Analisi visibilità per ricerche Recruiter...',
    errNeedInput: 'Carica il PDF di LinkedIn oppure inserisci Sommario / Informazioni (almeno 30 caratteri).',
    errPdfTooBig: 'Il file PDF deve essere inferiore a 5 MB.',
    errLimit: 'Limite giornaliero ospiti (3 analisi) raggiunto. Accedi gratis per continuare senza limiti!',
    errGeneric: "L'ottimizzatore IA è temporaneamente occupato. Riprova tra qualche secondo.",
    scoreLabel: 'LinkedIn Recruiter Score',
    headlineScore: 'SEO Sommario',
    keywordsScore: 'Parole Chiave',
    aboutScore: 'Efficacia Bio',
    headlinesTitle: '3 Headline Ottimizzate per i Recruiter (≤ 220 caratteri)',
    aboutTitle: 'Sezione Informazioni Riscritta (Prime 2 righe d’impatto)',
    aboutHint: 'Le prime 2 righe attirano l’attenzione prima del clic su "...altro".',
    keywordsTitle: 'Parole Chiave Mancanti nelle Ricerche Recruiter',
    copyAllKeywords: 'Copia tutte',
    fixesTitle: '3 Interventi Rapidi sul Profilo',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato!',
    ctaTitle: 'Ora adatta CV e Lettera di Presentazione per lo stesso ruolo',
    ctaDesc: 'Importa il PDF LinkedIn nel nostro CV Builder a 10 sezioni, esegui il test ATS e crea lettere personalizzate.',
    ctaBtn: 'Apri AI-Letter Gratis →',
    guideTitle: 'Come i Recruiter Trovano i Candidati su LinkedIn',
    guideP: 'La ricerca di LinkedIn Recruiter dà massimo peso a Sommario (Headline), titoli lavorativi, competenze e prime righe delle Informazioni. Inserire competenze tecniche precise e risultati misurabili aumenta i contatti diretti.',
    faqs: [
      { q: 'Come scarico il mio profilo LinkedIn in PDF?', a: 'Apri il tuo profilo LinkedIn, clicca su "Altro" accanto ai pulsanti principali e seleziona "Salva come PDF". Carica qui il file scaricato.' },
      { q: 'Lo strumento è davvero gratuito senza account?', a: 'Sì, puoi eseguire fino a 3 analisi al giorno senza registrazione, oppure accedere gratis per utilizzo illimitato.' },
      { q: 'L’IA inventa numeri o risultati falsi?', a: 'Mai: se mancano dati numerici, vengono inseriti segnaposto come [X%] affinché tu inserisca solo metriche reali.' },
    ],
  },
};

export default function LinkedInOptimizerPage() {
  const { uiLang } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const langPrefix = uiLang && uiLang !== 'en' ? `/${uiLang}` : '';
  const t = COPY[uiLang] || COPY.en;

  const [targetRole, setTargetRole] = useState('');
  const [headline, setHeadline] = useState('');
  const [about, setAbout] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  const fileInputRef = useRef(null);

  const getDailyKey = () => `li_opt_scans_${new Date().toISOString().slice(0, 10)}`;
  const getDailyCount = () => parseInt(localStorage.getItem(getDailyKey()) || '0', 10);

  const handlePdfUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(t.errPdfTooBig);
      return;
    }
    setError('');
    setFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = String(reader.result || '').split(',')[1];
      if (base64) {
        setPdfFile({ inlineData: { data: base64, mimeType: file.type || 'application/pdf' } });
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPdf = () => {
    setPdfFile(null);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleOptimize = async () => {
    setError('');
    if (!pdfFile && (headline.trim().length + about.trim().length < 30)) {
      setError(t.errNeedInput);
      return;
    }
    if (!user && getDailyCount() >= DAILY_GUEST_LIMIT) {
      setError(t.errLimit);
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const data = await optimizeLinkedInProfile({
        headline,
        about,
        targetRole,
        jobDescription,
        pdfFilePart: pdfFile,
        outputLanguage: UI_TO_PROMPT_LANG[uiLang] || 'English',
      });
      setResult(data);
      if (!user) {
        localStorage.setItem(getDailyKey(), String(getDailyCount() + 1));
      }
    } catch (err) {
      console.error('LinkedIn Optimizer error:', err);
      setError(t.errGeneric);
    } finally {
      setLoading(false);
    }
  };

  const copyText = (key, text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const scoreColor = (s) => {
    if (s >= 75) return 'text-emerald-400';
    if (s >= 50) return 'text-amber-400';
    return 'text-rose-400';
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans flex flex-col items-center px-4 py-8 md:py-12">
      {/* Top Navigation */}
      <header className="w-full max-w-4xl flex items-center justify-between gap-4 mb-10">
        <Link to={langPrefix || '/'} className="flex items-center gap-2.5 font-black text-white text-lg tracking-tight">
          <img src="/android-chrome-192x192.png" alt="AI-Letter" className="w-8 h-8 rounded-lg border border-slate-700" />
          AI-Letter
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            to={user ? '/dashboard' : '/login'}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
          >
            {user ? 'Dashboard' : 'Login Free'}
          </Link>
        </div>
      </header>

      <main className="w-full max-w-4xl space-y-8">
        {/* Hero */}
        <section className="text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
            <Search className="w-3.5 h-3.5" />
            {t.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            {t.h1}
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {t.lead}
          </p>
        </section>

        {/* Optimizer Form */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 md:p-8 shadow-2xl space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.targetRoleLabel}
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder={t.targetRolePlaceholder}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.uploadPdf}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handlePdfUpload}
                className="hidden"
              />
              {fileName ? (
                <div className="flex items-center justify-between gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-emerald-300 font-semibold">
                  <span className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="truncate">{fileName}</span>
                  </span>
                  <button type="button" onClick={clearPdf} className="p-1 hover:text-white" aria-label="Remove PDF">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 border border-dashed border-slate-700 hover:border-indigo-500 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors"
                >
                  <Upload className="w-4 h-4 text-indigo-400" />
                  <span>{t.uploadHint}</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.headlineLabel}
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder={t.headlinePlaceholder}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.aboutLabel}
              </label>
              <textarea
                rows={5}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder={t.aboutPlaceholder}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 resize-y transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.jdLabel}
              </label>
              <textarea
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder={t.jdPlaceholder}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 resize-y transition-colors"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center justify-between gap-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-xl px-4 py-3 text-xs font-semibold">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {error}
              </span>
              {error === t.errLimit && (
                <Link to="/login" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold shrink-0">
                  Login Free
                </Link>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleOptimize}
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/20 transition-all disabled:opacity-60 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? t.running : t.runBtn}
          </button>
        </section>

        {/* Results */}
        {result && (
          <section className="space-y-6">
            {/* Score Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.scoreLabel}</p>
                <div className="flex items-baseline justify-center md:justify-start gap-2">
                  <span className={`text-5xl font-black ${scoreColor(result.overallScore)}`}>
                    {result.overallScore}
                  </span>
                  <span className="text-slate-500 text-lg font-bold">/ 100</span>
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
                  {result.verdict}
                </span>
              </div>

              <div className="w-full md:w-1/2 space-y-3">
                {[
                  { label: t.headlineScore, val: result.breakdown?.headline ?? 0 },
                  { label: t.keywordsScore, val: result.breakdown?.keywords ?? 0 },
                  { label: t.aboutScore, val: result.breakdown?.about ?? 0 },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-300">{bar.label}</span>
                      <span className={scoreColor(bar.val)}>{bar.val}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all"
                        style={{ width: `${bar.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Optimized Headlines */}
            {result.headlines?.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-indigo-400" />
                  {t.headlinesTitle}
                </h2>
                <div className="space-y-3">
                  {result.headlines.map((h, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400">
                            {h.style}
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            {h.text.length}/220
                          </span>
                        </div>
                        <p className="text-sm text-slate-100 font-semibold break-words">{h.text}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(`hl-${idx}`, h.text)}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 shrink-0 transition-colors"
                      >
                        {copiedKey === `hl-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === `hl-${idx}` ? t.copiedBtn : t.copyBtn}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optimized About */}
            {result.optimizedAbout && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-black text-white">{t.aboutTitle}</h2>
                    <p className="text-xs text-slate-400">{t.aboutHint}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('about', result.optimizedAbout)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-xs font-bold text-indigo-200 flex items-center gap-1.5 transition-colors"
                  >
                    {copiedKey === 'about' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === 'about' ? t.copiedBtn : t.copyBtn}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed bg-slate-950 border border-slate-800 rounded-2xl p-4">
                  {result.optimizedAbout}
                </pre>
              </div>
            )}

            {/* Missing Keywords + Quick Fixes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.missingKeywords?.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-black uppercase tracking-wider text-amber-300">
                      {t.keywordsTitle}
                    </h2>
                    <button
                      type="button"
                      onClick={() => copyText('kws', result.missingKeywords.join(', '))}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
                    >
                      {copiedKey === 'kws' ? t.copiedBtn : t.copyAllKeywords}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.missingKeywords.map((kw, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 text-xs font-semibold">
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {result.quickFixes?.length > 0 && (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
                  <h2 className="text-sm font-black uppercase tracking-wider text-emerald-300">
                    {t.fixesTitle}
                  </h2>
                  <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                    {result.quickFixes.map((fix, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{fix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Conversion CTA */}
            <div className="bg-gradient-to-r from-indigo-900/60 to-violet-900/50 border border-indigo-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center md:text-left">
                <h3 className="text-lg font-black text-white flex items-center justify-center md:justify-start gap-2">
                  <Lock className="w-4 h-4 text-indigo-300" />
                  {t.ctaTitle}
                </h3>
                <p className="text-xs text-indigo-100/80 max-w-xl">{t.ctaDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(user ? '/dashboard' : '/login')}
                className="px-5 py-3 rounded-xl bg-white text-slate-900 font-black text-xs hover:bg-slate-100 transition-colors shrink-0 flex items-center gap-2 cursor-pointer"
              >
                {t.ctaBtn} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        )}

        {/* Educational SEO Guide & FAQ */}
        <section className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 md:p-8 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl font-black text-white">{t.guideTitle}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t.guideP}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {t.faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1.5">
                <h3 className="text-xs font-black text-indigo-300">{faq.q}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Navigation */}
        <nav aria-label="Related AI-Letter Tools" className="pt-6 border-t border-slate-800/80 text-xs text-slate-400 space-y-3">
          <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500">
            More AI-Letter Generators &amp; Guides:
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to={langPrefix || '/'} className="px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-indigo-300 transition-colors">
              AI-Letter Home
            </Link>
            <Link to={`${langPrefix}/ats-resume-checker`} className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 text-amber-300 font-semibold transition-colors">
              ATS Resume Checker
            </Link>
            <Link to={`${langPrefix}/linkedin-message`} className="px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-300 transition-colors">
              LinkedIn Easy Apply
            </Link>
            <Link to={`${langPrefix}/linkedin-cold-message-templates`} className="px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-300 transition-colors">
              LinkedIn Cold Messages
            </Link>
            <Link to={`${langPrefix}/subject-line`} className="px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-300 transition-colors">
              Email Subject Line
            </Link>
            {SEO_ROLE_PAGES.slice(0, 8).map((p) => (
              <Link key={p.slug} to={`${langPrefix}${p.path}`} className="px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-300 transition-colors">
                {(p.locales[uiLang] || p.locales.en).roleName}
              </Link>
            ))}
          </div>
        </nav>
      </main>
    </div>
  );
}
