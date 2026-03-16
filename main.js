/* =============================================
   Vertex Finance — main.js
   Complete: stars, theme, i18n, calculator, reveal
   ============================================= */

// ---- Stars (static canvas, single draw) ----
(function initStars() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const COUNT = 100;
  let stars = [], w, h;

  function build() {
    stars = [];
    for (let i = 0; i < COUNT; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.2,
        o: 0.15 + Math.random() * 0.5,
        green: Math.random() < 0.25,
      });
    }
  }

  function draw() {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.clearRect(0, 0, w, h);
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = light
        ? (s.green ? `rgba(16,185,129,${s.o * 0.3})` : `rgba(15,23,42,${s.o * 0.2})`)
        : (s.green ? `rgba(16,185,129,${s.o * 0.6})` : `rgba(255,255,255,${s.o})`);
      ctx.fill();
    });
  }
  window._redrawStars = draw;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    build();
    draw();
  }

  let tid;
  window.addEventListener('resize', () => { clearTimeout(tid); tid = setTimeout(resize, 200); });
  resize();
})();

// ---- Theme ----
const THEME_KEY = 'vertex-theme';
function getTheme() { return localStorage.getItem(THEME_KEY) || 'dark'; }
function setTheme(t) {
  t = t === 'light' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, t);
  document.documentElement.setAttribute('data-theme', t);
  if (window._redrawStars) window._redrawStars();
  window.dispatchEvent(new CustomEvent('vertex:theme'));
}

document.addEventListener('DOMContentLoaded', () => {
  setTheme(getTheme());
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', () => setTheme(getTheme() === 'light' ? 'dark' : 'light'));
});

// ---- i18n ----
const LANG_KEY = 'vertex-lang';
const YEAR = new Date().getFullYear();

const i18n = {
  pt: {
    skipToContent: 'Saltar para o conteudo',
    navFeatures: 'Recursos',
    navHowItWorks: 'Como funciona',
    navCalculator: 'Calculadora',
    navDownload: 'Download',
    heroBadge: '100% gratis \u2022 iOS e Android',
    heroTitle1: 'As suas financas',
    heroTitle2: 'simples e claras.',
    heroDesc: 'Receitas, despesas, patrimonio e metas num so lugar. Interface escura, limpa e sem ruido \u2014 sem anuncios nem subscricoes escondidas.',
    heroCta1: 'Descarregar gratis',
    heroCta2: 'Ver recursos',
    heroStat1: 'Moedas suportadas',
    heroStat2: 'Idiomas',
    heroStat3: 'Para sempre',
    phoneGreeting: 'Ola, Jose',
    phonePatLabel: 'Patrimonio liquido',
    phoneIncome: 'Receita',
    phoneExpense: 'Despesa',
    phoneGoals: 'Metas',
    phoneTx1Name: 'Salario',
    phoneTx1Cat: 'Trabalho',
    phoneTx2Name: 'Supermercado',
    phoneTx2Cat: 'Alimentacao',
    phoneTx3Name: 'Freelance',
    phoneTx3Cat: 'Extra',
    testimonial1: '\u201CFinalmente um app que nao complica.\u201D',
    testimonial2: '\u201CA calculadora de juros compostos ajudou-me a planear a reforma.\u201D',
    testimonial3: '\u201CMelhor que os pagos que testei.\u201D',
    testimonial4: '\u201CMetas e marcos de conquista fazem toda a diferenca.\u201D',
    testimonial5: '\u201CZero enrolacao. Exatamente o que precisava.\u201D',
    testimonial6: '\u201CConsigo ver para onde vai o dinheiro.\u201D',
    featuresTag: 'Recursos',
    featuresTitle: 'Tudo o que importa, sem excesso.',
    featuresDesc: 'O Vertex foi desenhado para fazer o essencial muito bem: registar movimentos, ver o patrimonio a evoluir e planear metas com clareza.',
    feat1Title: 'Receitas e despesas',
    feat1Desc: 'Registe entradas e saidas por categoria. Veja totais por mes, ultimos 6 meses, ano ou periodo completo.',
    feat2Title: 'Patrimonio em tempo real',
    feat2Desc: 'Acompanhe o patrimonio liquido a cada lancamento e veja como as decisoes de hoje se acumulam no longo prazo.',
    feat3Title: 'Planeamento de metas',
    feat3Desc: 'Descubra quanto investir por mes para chegar a sua meta na data desejada, com juros compostos.',
    feat4Title: 'Marcos de conquista',
    feat4Desc: 'Visualize a escalada ate ao seu objetivo com marcos claros \u2014 10%, 25%, 50%, 75% e 100%.',
    feat5Title: 'Analises visuais',
    feat5Desc: 'Graficos simples para perceber para onde vai o dinheiro, sem dashboards sobrecarregados.',
    feat6Title: 'Idioma e moeda',
    feat6Desc: 'App em portugues e ingles. Suporte a EUR, USD, GBP e BRL \u2014 pronto para quem vive entre paises.',
    howTag: 'Como funciona',
    howTitle: '3 passos para o controlo total.',
    step1Title: 'Registe os seus movimentos',
    step1Desc: 'Adicione receitas e despesas com um toque. Categorize tudo de forma rapida e intuitiva.',
    step2Title: 'Acompanhe a evolucao',
    step2Desc: 'Veja o patrimonio a crescer em tempo real com graficos e analises claras, sem complicacoes.',
    step3Title: 'Defina e alcance metas',
    step3Desc: 'Crie metas financeiras com prazos e acompanhe marcos de 10% a 100% ate a conquista total.',
    calcTag: 'Calculadora',
    calcTitle: 'Simule o crescimento do seu patrimonio.',
    calcDesc: 'Valor inicial, aporte mensal, taxa de juros e periodo. Veja o impacto dos juros compostos em tempo real.',
    calcInitial: 'Valor inicial (\u20AC)',
    calcMonthly: 'Aporte mensal (\u20AC)',
    calcRate: 'Taxa de juros (% ao ano)',
    calcPeriod: 'Periodo',
    calcYears: 'anos',
    calcMonths: 'meses',
    calcResultLabel: 'Patrimonio estimado',
    calcInvestedLabel: 'Total investido',
    calcInterestLabel: 'Juros ganhos',
    calcChartTotal: 'Patrimonio total',
    calcChartInvested: 'Total investido',
    calcStart: 'Inicio',
    calcMonthsLabel: 'meses',
    downloadTag: 'Download',
    downloadTitle: 'Em breve nas lojas.',
    downloadDesc: 'O Vertex Finance estara disponivel gratuitamente na App Store e na Google Play. Sem anuncios, sem mensalidade.',
    storeAppleLabel: 'Em breve na',
    storeGoogleLabel: 'Em breve no',
    storeNotify: 'Avise-me quando estiver disponivel',
    aboutTag: 'Sobre',
    aboutTitle: 'Feito por quem entende de dinheiro e de codigo.',
    aboutRole: 'Desenvolvedor independente',
    aboutP1: 'Vertex Finance nasceu da vontade de ter um app de financas pessoais que fosse simples de usar e que realmente ajudasse a tomar decisoes \u2014 sem complicacao nem assinaturas caras.',
    aboutP2: 'Ola, sou o Jose Victor \u2014 desenvolvedor de software independente. Criei o Vertex Finance para simplificar a forma como acompanha gastos, metas e investimentos, tudo num so lugar.',
    aboutCtaText: 'Precisa de um sistema sob medida para o seu negocio? Posso ajudar a idealizar e desenvolver a solucao certa.',
    aboutCtaBtn: 'Falar sobre um projeto \u2192',
    footerTagline: 'As suas financas sob controle.',
    footerBack: 'Voltar ao topo \u2191',
    footerCopy: '\u00A9 ' + YEAR + ' Vertex Finance. Todos os direitos reservados.',
  },
  en: {
    skipToContent: 'Skip to content',
    navFeatures: 'Features',
    navHowItWorks: 'How it works',
    navCalculator: 'Calculator',
    navDownload: 'Download',
    heroBadge: '100% free \u2022 iOS & Android',
    heroTitle1: 'Your finances',
    heroTitle2: 'simple and clear.',
    heroDesc: 'Income, expenses, net worth and goals in one place. Dark, clean interface with no clutter \u2014 no ads, no hidden subscriptions.',
    heroCta1: 'Download free',
    heroCta2: 'See features',
    heroStat1: 'Currencies supported',
    heroStat2: 'Languages',
    heroStat3: 'Forever',
    phoneGreeting: 'Hi, Jose',
    phonePatLabel: 'Net worth',
    phoneIncome: 'Income',
    phoneExpense: 'Expense',
    phoneGoals: 'Goals',
    phoneTx1Name: 'Salary',
    phoneTx1Cat: 'Work',
    phoneTx2Name: 'Grocery',
    phoneTx2Cat: 'Food',
    phoneTx3Name: 'Freelance',
    phoneTx3Cat: 'Extra',
    testimonial1: '\u201CFinally an app that doesn\u2019t overcomplicate things.\u201D',
    testimonial2: '\u201CThe compound interest calculator helped me plan retirement.\u201D',
    testimonial3: '\u201CBetter than the paid ones I tried.\u201D',
    testimonial4: '\u201CGoals and milestones make all the difference.\u201D',
    testimonial5: '\u201CZero fluff. Exactly what I needed.\u201D',
    testimonial6: '\u201CI can see where my money is going.\u201D',
    featuresTag: 'Features',
    featuresTitle: 'Everything that matters, nothing more.',
    featuresDesc: 'Vertex is designed to do the essentials really well: track transactions, watch your net worth grow, and plan goals with clarity.',
    feat1Title: 'Income & expenses',
    feat1Desc: 'Log income and expenses by category. View totals by month, last 6 months, year or full period.',
    feat2Title: 'Real-time net worth',
    feat2Desc: 'Track your net worth with every entry and see how today\u2019s decisions add up over time.',
    feat3Title: 'Goal planning',
    feat3Desc: 'Find out how much to invest each month to hit your goal by the date you want, with compound interest.',
    feat4Title: 'Milestones',
    feat4Desc: 'Visualise your progress with clear milestones \u2014 10%, 25%, 50%, 75% and 100%.',
    feat5Title: 'Visual analytics',
    feat5Desc: 'Simple charts to see where your money goes, without overwhelming dashboards.',
    feat6Title: 'Language & currency',
    feat6Desc: 'App in Portuguese and English. Support for EUR, USD, GBP and BRL \u2014 for anyone living across countries.',
    howTag: 'How it works',
    howTitle: '3 steps to total control.',
    step1Title: 'Log your transactions',
    step1Desc: 'Add income and expenses with a tap. Categorise everything quickly and intuitively.',
    step2Title: 'Track your progress',
    step2Desc: 'Watch your net worth grow in real time with clear charts and analytics, no complications.',
    step3Title: 'Set and reach goals',
    step3Desc: 'Create financial goals with deadlines and track milestones from 10% to 100% completion.',
    calcTag: 'Calculator',
    calcTitle: 'Simulate your wealth growth.',
    calcDesc: 'Initial amount, monthly contribution, interest rate and period. See the impact of compound interest in real time.',
    calcInitial: 'Initial amount (\u20AC)',
    calcMonthly: 'Monthly contribution (\u20AC)',
    calcRate: 'Interest rate (% per year)',
    calcPeriod: 'Period',
    calcYears: 'years',
    calcMonths: 'months',
    calcResultLabel: 'Estimated wealth',
    calcInvestedLabel: 'Total invested',
    calcInterestLabel: 'Interest earned',
    calcChartTotal: 'Total wealth',
    calcChartInvested: 'Total invested',
    calcStart: 'Start',
    calcMonthsLabel: 'months',
    downloadTag: 'Download',
    downloadTitle: 'Coming soon to app stores.',
    downloadDesc: 'Vertex Finance will be available free on the App Store and Google Play. No ads, no subscription.',
    storeAppleLabel: 'Coming soon on',
    storeGoogleLabel: 'Coming soon on',
    storeNotify: 'Notify me when available',
    aboutTag: 'About',
    aboutTitle: 'Built by someone who gets both money and code.',
    aboutRole: 'Independent developer',
    aboutP1: 'Vertex Finance was born from the desire to have a personal finance app that was simple to use and actually helped with decisions \u2014 no hassle, no expensive subscriptions.',
    aboutP2: 'Hi, I\u2019m Jose Victor \u2014 independent software developer. I created Vertex Finance to simplify how you track spending, goals and investments, all in one place.',
    aboutCtaText: 'Need a custom system for your business? I can help you design and build the right solution.',
    aboutCtaBtn: 'Discuss a project \u2192',
    footerTagline: 'Your finances under control.',
    footerBack: 'Back to top \u2191',
    footerCopy: '\u00A9 ' + YEAR + ' Vertex Finance. All rights reserved.',
  },
};

let currentLang = localStorage.getItem(LANG_KEY) || 'pt';

function t(key) { return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.pt && i18n.pt[key]) || key; }

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';

  const dict = i18n[lang] || i18n.pt;

  // Title & meta
  document.title = lang === 'en'
    ? 'Vertex Finance \u2014 Simple, modern personal finance app'
    : 'Vertex Finance \u2014 App de financas pessoais simples e moderno';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = lang === 'en'
    ? 'Vertex Finance is a simple, free personal finance app to track income, expenses, net worth and goals.'
    : 'Vertex Finance e o app de financas pessoais simples e gratuito para acompanhar receitas, despesas, patrimonio e metas.';

  // All data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });

  // Footer copy
  const fc = document.getElementById('footer-copy');
  if (fc) fc.textContent = dict.footerCopy;

  // Lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('lang-btn--active', btn.getAttribute('data-lang') === lang);
  });

  window.dispatchEvent(new CustomEvent('vertex:lang', { detail: { lang } }));
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === 'pt' || lang === 'en') applyLang(lang);
    });
  });
});

// ---- Mobile nav ----
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  navLinks.addEventListener('click', e => {
    if (e.target.matches('.nav__link')) {
      navLinks.classList.remove('is-open');
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});

// ---- Marquee duplication ----
document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  const items = track.innerHTML;
  track.innerHTML = items + items;
});

// ---- Scroll reveal ----
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
  } else {
    els.forEach(el => el.classList.add('is-visible'));
  }
});

// ---- Calculator ----
document.addEventListener('DOMContentLoaded', () => {
  const els = {
    initial: document.getElementById('calc-initial'),
    monthly: document.getElementById('calc-monthly'),
    rate: document.getElementById('calc-rate'),
    period: document.getElementById('calc-period'),
    unit: document.getElementById('calc-unit'),
    total: document.getElementById('calc-total'),
    invested: document.getElementById('calc-invested'),
    interest: document.getElementById('calc-interest'),
    canvas: document.getElementById('calc-chart'),
  };

  if (!els.initial || !els.total) return;

  const fmt = n => new Intl.NumberFormat('pt-PT', {
    style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(n) + ' \u20AC';

  function getMonths() {
    const p = Number(els.period.value) || 1;
    return els.unit.value === 'years' ? p * 12 : p;
  }

  function compute() {
    const init = Number(els.initial.value) || 0;
    const monthly = Number(els.monthly.value) || 0;
    const rateYear = Number(els.rate.value) || 0;
    const months = Math.max(1, Math.min(600, getMonths()));
    const rm = rateYear / 100 / 12;

    let balance = init;
    const totals = [init], investeds = [init];
    let totalInvested = init;

    for (let m = 1; m <= months; m++) {
      balance = balance * (1 + rm) + monthly;
      totalInvested += monthly;
      totals.push(balance);
      investeds.push(totalInvested);
    }

    const interest = balance - totalInvested;
    els.total.textContent = fmt(balance);
    els.invested.textContent = fmt(totalInvested);
    els.interest.textContent = fmt(interest);

    return { totals, investeds, months };
  }

  let chart = null;

  function updateChart() {
    const data = compute();
    if (!window.Chart || !els.canvas) return;
    if (chart) chart.destroy();

    const light = document.documentElement.getAttribute('data-theme') === 'light';
    const gridC = light ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
    const tickC = light ? '#475569' : '#64748b';
    const lblStart = t('calcStart');
    const lblMonths = t('calcMonthsLabel');

    chart = new Chart(els.canvas, {
      type: 'line',
      data: {
        labels: data.totals.map((_, i) => i === 0 ? lblStart : i === data.months ? data.months + ' ' + lblMonths : ''),
        datasets: [
          {
            label: t('calcChartTotal'),
            data: data.totals,
            borderColor: '#10b981',
            backgroundColor: light ? 'rgba(16,185,129,0.08)' : 'rgba(16,185,129,0.12)',
            fill: true, tension: 0.35, pointRadius: 0, pointHoverRadius: 4, borderWidth: 2.5,
          },
          {
            label: t('calcChartInvested'),
            data: data.investeds,
            borderColor: 'rgba(148,163,184,0.5)',
            borderDash: [5, 5],
            backgroundColor: 'transparent',
            fill: false, tension: 0.35, pointRadius: 0, pointHoverRadius: 4, borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { color: tickC, usePointStyle: true, padding: 16 } },
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.label + ': ' + fmt(ctx.parsed.y),
            },
          },
        },
        scales: {
          x: { grid: { color: gridC }, ticks: { color: tickC, maxTicksLimit: 6 } },
          y: {
            grid: { color: gridC },
            ticks: {
              color: tickC,
              callback: v => v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v,
            },
          },
        },
      },
    });
  }

  // Listen to inputs
  [els.initial, els.monthly, els.rate, els.period, els.unit].forEach(el => {
    el.addEventListener('input', () => { compute(); updateChart(); });
  });

  // Initial compute
  compute();

  // Lazy load chart when section is visible
  function tryChart() {
    if (!window.Chart) {
      setTimeout(tryChart, 200);
      return;
    }
    const section = document.getElementById('calculator');
    if (section && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { updateChart(); obs.disconnect(); }
      }, { threshold: 0.1 });
      obs.observe(section);
    } else {
      updateChart();
    }
  }
  tryChart();

  // Rebuild on lang/theme change
  window.addEventListener('vertex:lang', () => { compute(); if (chart) updateChart(); });
  window.addEventListener('vertex:theme', () => { if (chart) updateChart(); });
});
