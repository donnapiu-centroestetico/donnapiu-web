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
  r.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -8).toFixed(1)); r.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -8).toFixed(1));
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

// Parola che ruota nell'hero. Due tempi che non si sovrappongono mai (verificato fotogramma per fotogramma):
// 1) la parola esce tutta insieme, sale appena e sfuma; 2) solo dopo la nuova entra lettera per lettera con uno sfalsamento corto.
let giro;
const ESCE = { durata: 420, salita: '-0.06em' }, ENTRA = { attesa: 440, durata: 760, passo: 24, discesa: '0.14em' };
function gira() {
  clearTimeout(giro);
  const el = document.querySelector('.gira'); if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const parole = [...el.children];
  parole.forEach((p) => { p.innerHTML = [...p.textContent].map((c) => `<span>${c}</span>`).join(''); });
  let i = 0;
  const cambia = () => {
    // A scheda nascosta le animazioni sono ferme ma il timer no: senza questo le uscite in sospeso, al rientro, spengono la parola appena tornata attiva.
    if (document.hidden) { giro = setTimeout(cambia, 4200); return; }
    const via = parole[i], on = parole[(i = (i + 1) % parole.length)];
    via.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${ESCE.salita})` }],
      { duration: ESCE.durata, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' })
      .finished.then((a) => { via.classList.remove('on'); a.cancel(); });
    on.classList.add('on');
    [...on.children].forEach((l, k) => l.animate(
      [{ opacity: 0, transform: `translateY(${ENTRA.discesa})` }, { opacity: 1, transform: 'none' }],
      { duration: ENTRA.durata, delay: ENTRA.attesa + k * ENTRA.passo, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }));
    giro = setTimeout(cambia, 4200);
  };
  giro = setTimeout(cambia, 3200);
}

// Nastro: al passaggio del mouse rallenta fino a fermarsi e riparte piano (play-state non ha easing).
addEventListener('pointerover', (e) => frena(e, 0)); addEventListener('pointerout', (e) => frena(e, 1));
function frena(e, meta) {
  const n = e.target.closest?.('.nastro'); if (!n || n.contains(e.relatedTarget)) return;
  const a = n.firstElementChild.getAnimations()[0]; if (!a) return;
  cancelAnimationFrame(n._f);
  const passo = () => { a.playbackRate += (meta - a.playbackRate) * 0.05; if (Math.abs(meta - a.playbackRate) > 0.01) n._f = requestAnimationFrame(passo); else a.playbackRate = meta; };
  passo();
}

// Orari calcolati sull'ora di Milano: badge nelle sezioni orari, frase sotto i bottoni dell'hero.
function stato() {
  const o = window.__orari; if (!o) return;
  const ora = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' }));
  const g = ora.getDay(), min = ora.getHours() * 60 + ora.getMinutes(), m = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
  const [apre, chiude] = o[g], aperto = apre && min >= m(apre) && min < m(chiude), h = (t) => t.replace(/^0/, '');
  let quando = '', alle = '';
  if (!aperto) for (let k = 0; k < 7; k++) {
    const d = (g + k) % 7;
    if (o[d][0] && (k > 0 || min < m(o[d][0]))) { quando = k === 0 ? 'oggi' : k === 1 ? 'domani' : ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'][d]; alle = h(o[d][0]); break; }
  }
  const testo = aperto ? `Aperto fino alle ${chiude}` : `Chiuso ora · apre ${quando} alle ${alle}`;
  document.querySelectorAll('.stato').forEach((el) => { el.dataset.aperto = aperto ? 1 : 0; el.textContent = testo; });
  document.querySelectorAll('[data-frase]').forEach((el) => {
    el.textContent = aperto
      ? `Oggi siamo in centro fino alle ${h(chiude)}: scrivici, ti rispondiamo tra un trattamento e l’altro.`
      : quando === 'oggi'
        ? `Oggi apriamo alle ${alle}: scrivici pure adesso, ti rispondiamo appena entriamo.`
        : `Ora siamo chiusi, riapriamo ${quando} alle ${alle}: scrivici pure, ti rispondiamo appena rientriamo.`;
  });
  document.querySelectorAll('.orari tr').forEach((tr) => tr.toggleAttribute('data-oggi', +tr.dataset.g === g));
}

// Puntini sotto le strisce di foto: uno per foto, quello attivo segue lo scroll, il clic ci porta.
function puntini() {
  document.querySelectorAll('.striscia').forEach((s) => {
    if (s.nextElementSibling?.classList.contains('puntini')) return;
    const foto = [...s.children], box = document.createElement('div');
    box.className = 'puntini'; box.setAttribute('aria-hidden', 'true'); // la striscia è già navigabile da tastiera
    box.append(...foto.map((f) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.onclick = () => f.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); return b; }));
    s.after(box);
    const aggiorna = () => {
      box.hidden = s.scrollWidth <= s.clientWidth + 1;
      const c = s.scrollLeft + s.clientWidth / 2;
      let i = 0; foto.forEach((f, k) => { if (Math.abs(f.offsetLeft + f.offsetWidth / 2 - c) < Math.abs(foto[i].offsetLeft + foto[i].offsetWidth / 2 - c)) i = k; });
      [...box.children].forEach((b, k) => b.toggleAttribute('data-on', k === i));
    };
    s.addEventListener('scroll', aggiorna, { passive: true }); new ResizeObserver(aggiorna).observe(s);
  });
}

document.addEventListener('astro:page-load', () => { disegna(); gira(); stato(); gift(); puntini(); });
