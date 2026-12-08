// Dati del centro: unica fonte per header, footer, JSON-LD e link WhatsApp.
export const site = {
  nome: 'Donna Più',
  payoff: 'centro estetico',
  url: 'https://donnapiucentroestetico.com',
  descrizione:
    'Centro estetico a Baranzate (MI), partner Comfort Zone: trattamenti viso e corpo, epilazione laser, massaggi, rituali, trucco sposa e gift card. Prenota su WhatsApp.',
  indirizzo: { via: 'Via Conciliazione, 1', cap: '20021', citta: 'Baranzate', prov: 'MI' },
  telefono: '02 356 1007',
  telefonoHref: 'tel:+39023561007',
  email: 'donnapiu.donna@gmail.com',
  whatsapp: '393894462994',
  whatsappLabel: '389 446 2994',
  instagram: 'https://www.instagram.com/donna_piu_centro_estetico',
  facebook: 'https://www.facebook.com/donnapiucentroesteticobaranzate',
  recensioni: 'https://share.google/PmSCXgsTJptcwC0FR',
  ragioneSociale: "DONNA PIU' DI BOCCALATTE MONICA",
  piva: '11899490962',
  titolare: 'Monica Boccalatte',
  mappa: 'https://www.google.com/maps/search/?api=1&query=Donna+Pi%C3%B9+centro+estetico+Via+Conciliazione+1+Baranzate',
};

// 0 = domenica. Orari in minuti dalla mezzanotte, usati anche dal badge "aperto ora".
export const orari: { giorno: string; schema: string; apre?: string; chiude?: string }[] = [
  { giorno: 'Domenica', schema: 'Sunday' },
  { giorno: 'Lunedì', schema: 'Monday', apre: '15:00', chiude: '19:30' },
  { giorno: 'Martedì', schema: 'Tuesday', apre: '09:00', chiude: '19:30' },
  { giorno: 'Mercoledì', schema: 'Wednesday', apre: '09:00', chiude: '19:30' },
  { giorno: 'Giovedì', schema: 'Thursday', apre: '09:00', chiude: '19:30' },
  { giorno: 'Venerdì', schema: 'Friday', apre: '09:00', chiude: '19:30' },
  { giorno: 'Sabato', schema: 'Saturday', apre: '08:00', chiude: '14:00' },
];

/** Link WhatsApp con messaggio precompilato. La provenienza (?da=volantino…) la aggiunge app.js. */
export const wa = (messaggio: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(messaggio)}`;

export const messaggi = {
  generico: 'Ciao Donna Più! Vorrei prenotare un appuntamento.',
  consulenza: 'Ciao Donna Più! Vorrei prenotare una consulenza per capire quale trattamento fa per me.',
  categoria: (nome: string) => `Ciao Donna Più! Vorrei informazioni e disponibilità per: ${nome}.`,
  servizio: (nome: string, prezzo: string) =>
    `Ciao Donna Più! Vorrei prenotare: ${nome} (${prezzo}). Quando avete disponibilità?`,
  sposa: 'Ciao Donna Più! Mi sposo e vorrei informazioni su trucco sposa e percorso pre-matrimonio.',
  gift: 'Ciao Donna Più! Vorrei regalare una gift card.',
  team: 'Ciao Donna Più! Vorrei prenotare un appuntamento.',
};

export const recensioni = [
  {
    testo:
      'Donna Più è il luogo dove l’accoglienza è al primo posto e la professionalità è al top. Ci vado da più di 30 anni e ogni volta mi sembra di stare in famiglia.',
    autore: 'Assunta',
  },
  {
    testo: 'Ottima esperienza! Luogo accogliente e personale disponibile. Un servizio valido e da consigliare.',
    autore: 'Rosario',
  },
  { testo: 'Consigliato, super gentili e servizio ottimo.', autore: 'Federica' },
];

export const team = [
  { nome: 'Monica Boccalatte', ruolo: 'Titolare', foto: 'titolare', bio: 'Guida Donna Più da oltre trent’anni: accoglie, ascolta e costruisce con te il percorso giusto.' },
  { nome: 'Giada', ruolo: 'Estetista', foto: 'operatrice-2', bio: 'Protocolli viso/corpo Comfort Zone, tecnologie, epilazione, manicure e pedicure.' },
  { nome: 'Alessia', ruolo: 'Estetista', foto: 'operatrice', bio: 'Protocolli viso/corpo Comfort Zone, tecnologie, epilazione, manicure e pedicure. Tecnica nail, extension, ciglia e sopracciglia.' },
];
