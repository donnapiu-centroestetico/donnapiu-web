# Donna Più — sito

Sito statico in [Astro](https://astro.build): HTML puro, JS minimo, immagini ottimizzate in build.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/ (da caricare su Netlify, Vercel, Cloudflare Pages…)
```

## Dove mettere le mani

| Cosa | File |
| --- | --- |
| Prezzi, trattamenti, testi delle categorie, FAQ | `src/data/trattamenti.ts` |
| Telefono, WhatsApp, orari, recensioni, team, messaggi precompilati | `src/data/site.ts` |
| Colori, caratteri, componenti (design system) | `src/styles/global.css` · anteprima su `/design-system/` |
| Foto | `src/assets/foto/` (richiamate per nome: `<Foto nome="laser" />`) |
| Logo e favicon | `src/assets/logo*.svg`, `public/favicon.svg` |

Cerca `TODO(titolare)` per i punti da confermare (nomi del team, due voci del listino).

## WhatsApp

Ogni bottone apre `wa.me` con un messaggio scritto in base alla pagina. Dal listino si possono scegliere più
trattamenti: finiscono in un unico messaggio. Aggiungendo `?da=volantino` (o `listino`, `insegna`, `qr`,
`instagram`, `facebook`, `google`, `giftcard`) all'indirizzo, la provenienza viene scritta in fondo al messaggio.

## Listino stampabile

`/trattamenti/` ha un foglio di stile per la stampa: Stampa → Salva come PDF.
`public/listino.pdf` è il listino attuale scaricato dal vecchio sito.

## Prenotazioni e pagamenti (futuro)

Il sito è statico ma pronto: ogni trattamento ha un `id` stabile (`categoria/voce`) e un campo `durata`.
Per il calendario: aggiungere un adapter Astro (es. `@astrojs/vercel`), le route in `src/pages/api/` e
sostituire il bottone prezzo in `src/components/Listino.astro`. Le pagine restano statiche.

## Variante 3D

Sul branch `3d` c'è `/negozio-3d/`: la vetrina in three.js, si entra e si scelgono i trattamenti dalle pareti.
