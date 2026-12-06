const statusBox = document.getElementById('statusBox');
const redFlagBox = document.getElementById('redFlagBox');
const reviewBanner = document.getElementById('reviewBanner');
const reviewLink = document.getElementById('reviewLink');
const reviewDismiss = document.getElementById('reviewDismiss');
const jdInput = document.getElementById('jdInput');
const charCount = document.getElementById('charCount');
const langBadge = document.getElementById('langBadge');

const USES_KEY = 'ailetter_ext_uses';
const REVIEW_DISMISSED_KEY = 'ailetter_ext_review_dismissed';

let detectedSource = 'chrome-extension';
let detectedLang = 'en';
let detectedTitle = '';

function analyzeJobRedFlagsLocal(text, title) {
  const clean = String(text || '').trim();
  if (!clean) return { level: 'clean', flags: [] };
  const flags = [];
  const lower = clean.toLowerCase();
  const titleLower = String(title || '').toLowerCase();

  if (clean.length < 400) flags.push('Very brief/vague description');
  if (!/(\$|€|£|pln|chf|uah|грн|\bk\b\/?yr|salary|compensation|gehalt|vergütung|ral|stipendio|зарплат)/i.test(clean)) {
    flags.push('No salary range listed');
  }
  if (/\b(rockstar|ninja|guru|like a family|wear many hats|unlimited overtime|fast-paced self-starter only|überstunden abgegolten|stressresistent|familiäres umfeld|flessibilità totale|stress-resistente)\b|сімейна атмосфера|стресостійк/i.test(clean)) {
    flags.push('Overwork buzzwords detected');
  }
  const isEntry = /\b(junior|intern|internship|werkstudent|praktikum|stage|tirocinio|trainee|стажер|інтерн)\b/i.test(titleLower || clean.slice(0, 180));
  if (isEntry && /\b([5-9]|1\d)\s*\+?\s*(years?|jahre|anni|років)/i.test(lower)) {
    flags.push('Junior/intern role asks 5+ yrs');
  }

  const level = flags.some((f) => f.includes('Overwork') || f.includes('5+ yrs'))
    ? 'warn'
    : flags.length > 0
      ? 'caution'
      : 'clean';
  return { level, flags };
}

function renderRedFlags() {
  const text = jdInput.value.trim();
  if (!text) {
    redFlagBox.className = 'redflag hidden';
    redFlagBox.textContent = '';
    return;
  }
  const res = analyzeJobRedFlagsLocal(text, detectedTitle);
  if (res.level === 'clean') {
    redFlagBox.className = 'redflag clean';
    redFlagBox.textContent = '✓ Job Check: Clear listing & salary cues present';
  } else {
    redFlagBox.className = `redflag ${res.level}`;
    redFlagBox.textContent = `⚠ Job Check: ${res.flags.join(' · ')}`;
  }
}

function syncReviewBanner() {
  const uses = parseInt(localStorage.getItem(USES_KEY) || '0', 10);
  const dismissed = localStorage.getItem(REVIEW_DISMISSED_KEY) === '1';
  if (uses >= 2 && !dismissed) {
    reviewBanner.classList.remove('hidden');
  } else {
    reviewBanner.classList.add('hidden');
  }
}

function recordUsage() {
  const next = parseInt(localStorage.getItem(USES_KEY) || '0', 10) + 1;
  localStorage.setItem(USES_KEY, String(next));
  syncReviewBanner();
}

function updateCount() {
  charCount.textContent = `${jdInput.value.trim().length} chars`;
  renderRedFlags();
}

function buildUrl(kind) {
  const base = 'https://ailetter.pro';
  const langPrefix = detectedLang && detectedLang !== 'en' ? `/${detectedLang}` : '';
  const params = new URLSearchParams();
  const text = jdInput.value.trim().slice(0, 3400);
  if (text) params.set('jd', text);
  if (detectedSource) params.set('src', detectedSource);
  params.set('utm_source', 'chrome_ext');

  if (kind === 'cover_letter') {
    return `${base}/dashboard?${params.toString()}`;
  }
  if (kind === 'roast') {
    params.set('mode', 'roast');
    return `${base}${langPrefix}/ats-resume-checker?${params.toString()}`;
  }
  return `${base}${langPrefix}/ats-resume-checker?${params.toString()}`;
}

async function init() {
  syncReviewBanner();
  jdInput.addEventListener('input', updateCount);

  reviewDismiss.addEventListener('click', () => {
    localStorage.setItem(REVIEW_DISMISSED_KEY, '1');
    syncReviewBanner();
  });
  reviewLink.addEventListener('click', () => {
    localStorage.setItem(REVIEW_DISMISSED_KEY, '1');
  });

  document.getElementById('btnAts').addEventListener('click', () => {
    recordUsage();
    chrome.tabs.create({ url: buildUrl('ats') });
  });
  document.getElementById('btnRoast').addEventListener('click', () => {
    recordUsage();
    chrome.tabs.create({ url: buildUrl('roast') });
  });
  document.getElementById('btnLetter').addEventListener('click', () => {
    recordUsage();
    chrome.tabs.create({ url: buildUrl('cover_letter') });
  });

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !tab.url || !/^https?:\/\//i.test(tab.url)) {
      statusBox.textContent = 'Paste any job description below to start.';
      statusBox.className = 'status warn';
      return;
    }

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['extractor.js'],
    });

    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => (window.__AILETTER_EXTRACTOR__ ? window.__AILETTER_EXTRACTOR__.extractJobData() : null),
    });

    if (result && result.text) {
      jdInput.value = result.text;
      detectedSource = result.source || detectedSource;
      detectedLang = result.lang || 'en';
      detectedTitle = result.title || '';
      langBadge.textContent = detectedLang.toUpperCase();
      statusBox.textContent = `✓ Extracted from ${detectedSource}: ${result.title}`;
      statusBox.className = 'status ok';
      updateCount();
    } else {
      statusBox.textContent = 'No job text found — highlight text or paste below.';
      statusBox.className = 'status warn';
    }
  } catch (err) {
    statusBox.textContent = 'Open a job page or paste the description below.';
    statusBox.className = 'status warn';
  }
}

init();
