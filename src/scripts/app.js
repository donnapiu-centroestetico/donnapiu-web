// Tutta l'interattività del sito. Niente framework: il sito resta statico e veloce.
const WA = '393894462994';
const PROVENIENZE = { volantino: 'dal volantino', listino: 'dal listino', insegna: 'passando davanti al negozio', qr: 'dal QR code', instagram: 'da Instagram', facebook: 'da Facebook', google: 'da Google', giftcard: 'da una gift card' };
const store = { get: (k, d) => { try { return JSON.parse(sessionStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} } };

// Provenienza: ?da=volantino sui QR e sui link social. Finisce in coda al messaggio WhatsApp.
const da = new URLSearchParams(location.search).get('da');
if (da && PROVENIENZE[da]) store.set('dp-da', da);
const firma = () => { const d = store.get('dp-da'); return d ? `\n(Vi ho trovate ${PROVENIENZE[d]})` : ''; };
export const waUrl = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg + firma())}`;

// Richiesta: i trattamenti scelti dal listino, composti in un unico messaggio.
const scelte = () => store.get('dp-scelte', []);
const messaggioScelte = (s) => `Ciao Donna Più! Vorrei prenotare:\n${s.map((v) => `• ${v.nome} (${v.prezzo})`).join('\n')}\nQuando avete disponibilità?`;
function disegna() {
  const s = scelte(), dock = document.querySelector('.dock');
  document.querySelectorAll('.scelta').forEach((b) => b.setAttribute('aria-pressed', String(s.some((v) => v.id === b.dataset.id))));
  if (!dock) return;
  dock.dataset.n = s.length;
  const tot = s.reduce((t, v) => t + v.euro, 0);
  dock.querySelector('b').textContent = s.length === 1 ? s[0].nome : `${s.length} trattamenti`;
  dock.querySelector('span').textContent = tot ? `€ ${tot.toLocaleString('it-IT')}` : '';
  dock.querySelector('.dock__wa').lastChild.textContent = s.length ? 'Invia richiesta' : 'Prenota';
}

document.addEventListener('click', (e) => {
  const scelta = e.target.closest('.scelta');
  if (scelta) {
    const s = scelte(), i = s.findIndex((v) => v.id === scelta.dataset.id);
    i >= 0 ? s.splice(i, 1) : s.push({ id: scelta.dataset.id, nome: scelta.dataset.nome, prezzo: scelta.dataset.prezzo, euro: +scelta.dataset.euro });
    store.set('dp-scelte', s); disegna(); return;
  }
  if (e.target.closest('.dock__svuota')) { store.set('dp-scelte', []); disegna(); return; }
  const link = e.target.closest('a[data-wa]');
  if (link) { const s = scelte(); link.href = waUrl('dock' in link.dataset && s.length ? messaggioScelte(s) : link.dataset.wa); return; }
  const burger = e.target.closest('.burger');
  if (burger) { const h = burger.closest('.header'); burger.setAttribute('aria-expanded', String(h.toggleAttribute('data-open'))); return; }
  const chip = e.target.closest('[data-gift-valore]');
  if (chip) { document.querySelectorAll('[data-gift-valore]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip))); gift(); }
});

// Cursore: anteprima dell'indice trattamenti, parallasse delle molecole, inclinazione gift card.
addEventListener('pointermove', (e) => {
  const r = document.documentElement.style;
  r.setProperty('--px', e.clientX); r.setProperty('--py', e.clientY);
  r.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -30).toFixed(1)); r.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -30).toFixed(1));
  r.setProperty('--rx', ((e.clientX / innerWidth - 0.5) * 14).toFixed(1)); r.setProperty('--ry', ((e.clientY / innerHeight - 0.5) * -10).toFixed(1));
}, { passive: true });

// Ricerca nel listino completo.
document.addEventListener('input', (e) => {
  if (e.target.matches('[data-filtro]')) {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.voce').forEach((v) => (v.hidden = !!q && !v.dataset.cerca.includes(q)));
    document.querySelectorAll('.gruppo, .categoria-stampa').forEach((g) => (g.hidden = !g.querySelector('.voce:not([hidden])')));
    const vuoto = document.querySelector('[data-vuoto]'); if (vuoto) vuoto.hidden = !!document.querySelector('.voce:not([hidden])');
  }
  if (e.target.matches('[data-gift-campo]')) gift();
});

// Gift card: anteprima dal vivo + messaggio WhatsApp con importo e destinatario.
function gift() {
  const card = document.querySelector('.gift'); if (!card) return;
  const chip = document.querySelector('[data-gift-valore][aria-pressed="true"]');
  const libero = document.querySelector('[data-gift-campo="valore"]').value.trim();
  const per = document.querySelector('[data-gift-campo="per"]').value.trim();
  const valore = libero || chip?.dataset.giftValore || '€ 50';
  card.querySelector('.gift__valore').textContent = valore;
  card.querySelector('[data-gift-per]').textContent = per ? `Per ${per}` : 'Per te';
  document.querySelector('[data-gift-wa]').dataset.wa = `Ciao Donna Più! Vorrei regalare una gift card: ${valore}${per ? `, per ${per}` : ''}. Come posso ritirarla?`;
}

// Parola che ruota nell'hero.
let giro;
function gira() {
  clearInterval(giro);
  const el = document.querySelector('.gira'); if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const parole = el.dataset.parole.split('|'); let i = 0;
  giro = setInterval(() => { i = (i + 1) % parole.length; el.innerHTML = `<span>${parole[i]}</span>`; }, 2400);
}

// "Aperto ora" calcolato sull'orario di Milano.
function stato() {
  const o = window.__orari; if (!o) return;
  const ora = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' }));
  const g = ora.getDay(), min = ora.getHours() * 60 + ora.getMinutes(), m = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
  const [apre, chiude] = o[g], aperto = apre && min >= m(apre) && min < m(chiude);
  let testo = aperto ? `Aperto ora · fino alle ${chiude}` : 'Chiuso ora';
  if (!aperto) for (let k = 0; k < 7; k++) { const d = (g + k) % 7; if (o[d][0] && (k > 0 || min < m(o[d][0]))) { testo += ` · apre ${k === 0 ? 'oggi' : k === 1 ? 'domani' : ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'][d]} alle ${o[d][0]}`; break; } }
  document.querySelectorAll('.stato').forEach((el) => { el.dataset.aperto = aperto ? 1 : 0; el.textContent = testo; });
  document.querySelectorAll('.orari tr').forEach((tr, i) => tr.toggleAttribute('data-oggi', +tr.dataset.g === g));
}

document.addEventListener('astro:page-load', () => { disegna(); gira(); stato(); gift(); });
