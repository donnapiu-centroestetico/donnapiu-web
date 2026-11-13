// Listino completo. Per cambiare un prezzo o aggiungere un trattamento si tocca solo questo file.
// Gli `id` (categoria/voce) sono stabili: serviranno come chiave quando arriverà la prenotazione a calendario.

export type Voce = {
  nome: string;
  prezzo?: number;
  da?: boolean; // "da € 150"
  unita?: string; // "al min."
  desc?: string;
  express?: number; // prezzo della versione express
  pack?: { n: number; prezzo: number }; // pacchetto sedute
  durata?: number; // minuti — TODO(titolare): compilare quando si attiva il calendario
};
export type Gruppo = { titolo?: string; nota?: string; voci: Voce[] };
export type Categoria = {
  slug: string;
  nome: string;
  breve: string; // riga per card e menu
  titoloSeo: string;
  descSeo: string;
  claim: string;
  intro: string[];
  punti: { titolo: string; testo: string }[];
  foto: string;
  galleria: string[];
  gruppi: Gruppo[];
  faq: { q: string; a: string }[];
};

export const euro = (n: number) => `€ ${n.toLocaleString('it-IT')}`;
export const prezzo = (v: Voce) =>
  v.prezzo == null ? 'in consulenza' : `${v.da ? 'da ' : ''}${euro(v.prezzo)}${v.unita ? ' ' + v.unita : ''}`;
export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const voceId = (c: Categoria, v: Voce) => `${c.slug}/${slugify(v.nome)}`;
export const prezzoMinimo = (c: Categoria) =>
  Math.min(...c.gruppi.filter((g) => g.titolo !== 'Add-on').flatMap((g) => g.voci.filter((v) => !v.unita).flatMap((v) => [v.prezzo, v.express])).filter((n): n is number => n != null));

export const categorie: Categoria[] = [
  {
    slug: 'viso',
    nome: 'Viso',
    breve: 'Pulizia, peeling, anti-age, idratazione',
    titoloSeo: 'Trattamenti viso e pulizia viso a Baranzate',
    descSeo:
      'Pulizia viso, peeling, trattamenti anti-age, idratanti e lenitivi con protocolli Comfort Zone. Prezzi chiari, versione completa o express. Prenota su WhatsApp.',
    claim: 'La pelle cambia. Il trattamento giusto, anche.',
    intro: [
      'Ogni trattamento viso da Donna Più parte da una domanda semplice: di cosa ha bisogno la tua pelle oggi? Lo capiamo insieme con lo Skin Test, un check-up professionale che misura sette parametri cutanei, e da lì scegliamo il protocollo.',
      'Lavoriamo con le formulazioni Comfort Zone: ingredienti di origine naturale e molecole high-tech, senza siliconi, parabeni né derivati animali, sviluppate e prodotte in Italia. Quasi tutti i protocolli esistono in versione completa e in versione express, per chi ha solo la pausa pranzo.',
    ],
    punti: [
      { titolo: 'Completo o express', testo: 'Lo stesso protocollo in due durate: scegli in base al tempo che hai.' },
      { titolo: 'Manualità dedicate', testo: 'Massaggio Kobido, pennelli, Regener-Lift: ogni linea ha la sua tecnica.' },
      { titolo: 'Si può potenziare', testo: 'Add-on occhi, glow peel, maschera peel-off o tecnologia Face & Body.' },
    ],
    foto: 'viso-massaggio',
    galleria: ['viso-device', 'viso-peeling', 'viso-luce', 'viso-massaggio-2'],
    gruppi: [
      {
        titolo: 'Pulizia viso',
        voci: [
          { nome: 'Pulizia viso completa', prezzo: 65, desc: 'Detersione, esfoliazione, vapore, rimozione delle impurità, maschera e massaggio finale. La base di ogni percorso.' },
          { nome: 'Pulizia viso express', prezzo: 55, desc: 'Pulizia profonda in tempi ridotti con dispositivo a ultrasuoni e maschera mirata.' },
        ],
      },
      {
        titolo: 'Difesa, lifestyle aging',
        voci: [
          { nome: 'Longevity', prezzo: 70, express: 40, desc: 'Anti-age per contrastare i segni dell’invecchiamento legati a stress, inquinamento e stile di vita.' },
          { nome: 'Skin Regimen Detox', prezzo: 60, desc: 'Trattamento detossinante per pelli stressate, spente e asfittiche.' },
        ],
      },
      {
        titolo: 'Peeling e lifting',
        voci: [
          { nome: 'Super Peel', prezzo: 70, express: 45, desc: 'Peeling multi-attivo per tutti i tipi di pelle, dalla più delicata alla più resistente. Esfoliazione profonda e rinnovamento cutaneo: pelle subito più levigata e luminosa.' },
          { nome: 'Ultra Glow Peel', prezzo: 70, express: 45, desc: 'Peeling intensivo per una carnagione uniforme e radiosa. Indicato per tono spento e macchie scure, con un’intensa azione schiarente.' },
          { nome: 'Pro-Lift', prezzo: 70, express: 45, desc: 'Trattamento viso e collo anti-age ridensificante e liftante. Con le manualità del massaggio Kobido ridona pienezza e ridefinisce i volumi del volto.' },
          { nome: '50+ Repair', prezzo: 80, desc: 'Contrasta l’assottigliamento della pelle, l’estrema secchezza e la perdita di densità. Ideale in menopausa e post-menopausa, quando la pelle diventa più secca e sottile.' },
        ],
      },
      {
        titolo: 'Rigenerazione',
        voci: [
          // TODO(titolare): nel listino cartaceo questa voce e l’ultima hanno lo stesso nome: verificare.
          { nome: 'Sacred Nature Regenerative', prezzo: 60, desc: 'Ripara e rigenera viso, collo e décolleté con prodotti biologici certificati e l’innovativo Regener-Lift Massage.' },
          { nome: 'Purificante riequilibrante', prezzo: 60 },
          { nome: 'Lifting Nature Regenerative Hydra', prezzo: 60 },
          { nome: 'Sacred Nature Regenerative Elixir', prezzo: 70, desc: 'Rivitalizza e dona straordinaria luminosità al viso con prodotti biologici certificati e un rituale in 7 step.' },
        ],
      },
      {
        titolo: 'Impurità',
        voci: [
          { nome: 'Active Pureness', prezzo: 55, desc: 'Maschera opacizzante alla spirulina per una pulizia profonda e delicata. Purifica e normalizza, lasciando la pelle fresca e compatta.' },
          { nome: 'Active Pureness Express', prezzo: 40, desc: 'Maschera purificante con argille bianche e verdi per contrastare l’iperproduzione di sebo.' },
        ],
      },
      {
        titolo: 'Idratazione',
        voci: [{ nome: 'Hydramemory', prezzo: 80, express: 45, desc: 'Idratazione profonda con maschera all’acido ialuronico e massaggio con pennelli, per una pelle fresca e luminosa.' }],
      },
      {
        titolo: 'Sensibilità',
        voci: [{ nome: 'Remedy', prezzo: 70, express: 40, desc: 'Rinnovante, fortificante e lenitivo con prebiotici e olio di marula, per pelli fragili e tendenti ai rossori.' }],
      },
      {
        titolo: 'Antiossidante',
        voci: [{ nome: 'Renight Recover Touch', prezzo: 60, express: 40, desc: 'Trattamento nutriente multivitaminico per viso, collo e décolleté ad azione riparatrice e protettiva.' }],
      },
      {
        titolo: 'Add-on',
        nota: 'Da aggiungere a qualsiasi protocollo, in base alle necessità.',
        voci: [
          { nome: 'Eye Recovery', prezzo: 15, desc: 'Rigenerante anti-età per il contorno occhi.' },
          { nome: 'Glow Peel', prezzo: 15, desc: 'Illuminante e uniformante.' },
          { nome: 'Peel-off Mask', prezzo: 20, desc: 'Rassodante e rimpolpante.' },
          { nome: 'Face & Body', prezzo: 2, unita: 'al min.', desc: 'Radiofrequenza, vacuum e laser a diodo sul viso.' },
          { nome: 'Thermolipolisi', prezzo: 1, unita: 'al min.' },
          { nome: 'Device', prezzo: 10, desc: 'Dispositivo a ultrasuoni per veicolare gli attivi.' },
        ],
      },
    ],
    faq: [
      { q: 'Ogni quanto fare la pulizia viso?', a: 'In genere una volta al mese o ogni cambio di stagione: dipende dal tipo di pelle. Lo valutiamo insieme alla prima seduta.' },
      { q: 'Che differenza c’è tra completo ed express?', a: 'Il protocollo e i prodotti sono gli stessi; nella versione express riduciamo i tempi di massaggio e posa. È pensata per il mantenimento o per chi ha poco tempo.' },
      { q: 'Ho la pelle sensibile: posso fare un peeling?', a: 'Sì, esistono peeling adatti anche alle pelli delicate. Prima però facciamo lo Skin Test e scegliamo intensità e protocollo più sicuri per te.' },
    ],
  },
  {
    slug: 'corpo',
    nome: 'Corpo',
    breve: 'Drenare, tonificare, rimodellare',
    titoloSeo: 'Trattamenti corpo, cellulite e rimodellamento a Baranzate',
    descSeo:
      'Trattamenti corpo drenanti, tonificanti e rimodellanti Comfort Zone, fanghi termali e percorsi Metodo Body con Body Test. Centro estetico Donna Più, Baranzate.',
    claim: 'Cinque obiettivi, un metodo.',
    intro: [
      'Preparare, drenare, tonificare, riattivare, sciogliere: i trattamenti corpo sono organizzati per obiettivo, così è più facile capire da dove partire. Fanghi con acqua termale di Bormio, oli essenziali, argille e manualità specifiche lavorano su ritenzione, cellulite, tono e adiposità localizzate.',
      'Per un risultato che duri proponiamo il Metodo Body: iniziamo dal Body Test, che analizza la composizione corporea su 10 parametri, complessivi e segmentali, e costruiamo un percorso di più sedute che unisce trattamenti, tecnologie e prodotti da usare a casa.',
    ],
    punti: [
      { titolo: 'Si parte dal Body Test', testo: 'Misuriamo la composizione corporea per scegliere il percorso, non per indovinarlo.' },
      { titolo: 'Mani + tecnologia', testo: 'I trattamenti si combinano con Face & Body 3.0, pressomassaggio e thermolipolisi.' },
      { titolo: 'Percorsi a pacchetto', testo: 'Da 5 a 10 sedute con autocura inclusa, a prezzo dedicato.' },
    ],
    foto: 'corpo-massaggio',
    galleria: ['gambe-massaggio', 'facebody-2', 'prodotti-3', 'cabina'],
    gruppi: [
      {
        titolo: 'Preparare e calmare',
        voci: [{ nome: 'Double Peel Body', prezzo: 55, express: 40, desc: 'Rigenerazione completa e profonda per una pelle compatta e levigata, con peeling meccanico e chimico e maschera nutriente anti-età.' }],
      },
      {
        titolo: 'Drenare',
        voci: [
          { nome: 'Detox & Drain', prezzo: 70, desc: 'Trattamento intensivo cellulite, drenante e detossinante, con acqua termale di Bormio e oli essenziali.' },
          { nome: 'Bendaggio Express', prezzo: 45, desc: 'Azione purificante abbinata a un booster drenante, ideale per gambe appesantite da cellulite edematosa.' },
        ],
      },
      {
        titolo: 'Tonificare',
        voci: [
          { nome: 'Body Active Massage', prezzo: 65, express: 40, desc: 'Rimodellante e tonificante, con maschera alle argille per ridare compattezza e vigore ai tessuti.' },
          { nome: 'Vital Burst', prezzo: 45, desc: 'Trattamento elasticizzante e rassodante: la manualità stimola i tessuti delicati della zona del seno per un aspetto più sodo e compatto.' },
        ],
      },
      {
        titolo: 'Riattivare',
        voci: [{ nome: 'Thermal Mud', prezzo: 60, express: 45, desc: 'Detossinazione e rimodellamento visibile grazie alla sinergia tra fango, acqua termale di Bormio e crema termogenica intensiva a doppia azione.' }],
      },
      {
        titolo: 'Sciogliere',
        voci: [
          { nome: '3 in 1', prezzo: 90, desc: 'Trattamento intensivo trifasico: riattiva la microcircolazione, stimola la lipolisi, rimodella e dona leggerezza alle gambe.' },
          { nome: 'Thermo Express', prezzo: 45, desc: 'Express intensivo ad azione termogenica per le imperfezioni più marcate e resistenti della cellulite.' },
          { nome: 'Cellulite Shaping Massage', prezzo: 70, desc: 'Massaggio rimodellante e rivitalizzante: riattiva la circolazione ed elimina i liquidi in eccesso.' },
          { nome: 'Thermo Shock Treatment', prezzo: 60, desc: 'Intensivo trifasico rimodellante, riattivante e tonificante: azione d’urto sulle adiposità localizzate.' },
          { nome: 'Gua Sha Mud Massage', prezzo: 70, desc: 'Massaggio riducente e rimodellante che aumenta l’attività metabolica, libera ristagni e tossine e riattiva la circolazione.' },
        ],
      },
      {
        titolo: 'Percorsi Metodo Body',
        nota: 'Pacchetti di più sedute. I “trattamenti specifici” si scelgono dopo il Body Test.',
        voci: [
          { nome: '10 trattamenti specifici + 4 Face & Body', prezzo: 1040 },
          { nome: '8 trattamenti specifici + 3 Face & Body', prezzo: 810 },
          { nome: '8 trattamenti specifici + 3 prodotti autocura', prezzo: 710 },
          { nome: '5 trattamenti specifici + 2 Face & Body', prezzo: 500 },
          { nome: '5 trattamenti specifici + 2 prodotti autocura', prezzo: 450 },
          { nome: '5 Osmotic Bliss Massage', prezzo: 400 },
          { nome: '5 Shape Massage', prezzo: 400 },
          { nome: '5 Collagen Massage', prezzo: 400 },
          { nome: '5 Magnesio Ritual', prezzo: 400 },
          { nome: '5 massaggi classici', prezzo: 320 },
          { nome: '5 pressoterapie con bende', prezzo: 300 },
        ],
      },
    ],
    faq: [
      { q: 'Quante sedute servono per vedere un risultato?', a: 'Già dalla prima seduta gambe e tessuti sono più leggeri; per un cambiamento stabile consigliamo un percorso di almeno 5 sedute ravvicinate, più il mantenimento.' },
      { q: 'Cos’è il Body Test?', a: 'È un’analisi della composizione corporea su 10 parametri, complessiva e segmentale. Ci dice dove c’è ritenzione, dove manca tono e ci permette di misurare i progressi.' },
    ],
  },
  {
    slug: 'hi-tech',
    nome: 'Hi-Tech',
    breve: 'Face & Body 3.0, presso, check-up',
    titoloSeo: 'Face & Body 3.0, pressomassaggio e check-up pelle a Baranzate',
    descSeo:
      'Radiofrequenza multipolare, vacuum e laser a diodo con Face & Body 3.0, pressomassaggio, thermolipolisi e check-up Skin Test e Body Test. Donna Più, Baranzate.',
    claim: 'La tecnologia, dove le mani non arrivano.',
    intro: [
      'Face & Body 3.0 unisce tre tecnologie in un solo manipolo: radiofrequenza multipolare, vacuum dinamico e laser a diodo. Lavorano in sinergia per un’azione lifting sul viso e tonificante e rimodellante sul corpo, senza aghi e senza tempi di recupero.',
      'Accanto ci sono il pressomassaggio, che aiuta la circolazione linfatica, la thermolipolisi e i due check-up con cui iniziamo ogni percorso: Skin Test per il viso, Body Test per il corpo.',
    ],
    punti: [
      { titolo: '3 tecnologie, 1 seduta', testo: 'Radiofrequenza, vacuum e laser a diodo lavorano insieme.' },
      { titolo: 'Viso e corpo', testo: 'Lifting e tono sul viso, rimodellamento sul corpo.' },
      { titolo: 'Prima si misura', testo: 'Skin Test e Body Test personalizzano trattamenti e autocura.' },
    ],
    foto: 'facebody',
    galleria: ['facebody-3', 'viso-luce', 'device', 'consulenza'],
    gruppi: [
      {
        titolo: 'Drenare',
        voci: [{ nome: 'Pressomassaggio', prezzo: 60, desc: 'Ideale per contrastare stasi linfatiche, edemi e cellulite edematosa.' }],
      },
      {
        titolo: 'Tono & lift',
        voci: [
          { nome: 'Face & Body 3.0', prezzo: 100, desc: 'Radiofrequenza multipolare, vacuum dinamico e laser a diodo: tre tecnologie in sinergia ad azione lifting, tonificante e rimodellante.' },
          { nome: 'Thermolipolisi corpo', prezzo: 60, desc: 'Favorisce la riduzione della cellulite e restituisce tono ed elasticità.' },
          // TODO(titolare): nel listino cartaceo la descrizione era copiata da un trattamento corpo: verificare.
          { nome: 'Thermolipolisi viso', prezzo: 70, desc: 'Calore controllato per ridare tono ed elasticità ai tessuti del viso.' },
        ],
      },
      {
        titolo: 'Anamnesi',
        nota: 'Check-up con tecnologie di ultima generazione per personalizzare trattamenti e autocura.',
        voci: [
          { nome: 'Skin Test viso', desc: 'Check-up professionale che valuta la pelle attraverso 7 parametri specifici.' },
          { nome: 'Body Test corpo', desc: 'Misurazione segmentale della composizione corporea su 10 parametri.' },
        ],
      },
    ],
    faq: [
      { q: 'Face & Body 3.0 fa male?', a: 'No: si avverte un calore piacevole e una leggera aspirazione. Dopo la seduta si torna subito alle proprie attività.' },
      { q: 'Si può abbinare ad altri trattamenti?', a: 'Sì. Si può aggiungere a un protocollo viso (a minuti) oppure inserire in un percorso Metodo Body.' },
    ],
  },
  {
    slug: 'laser',
    nome: 'Epilazione laser',
    breve: 'Laser Premium Comfort Zone, indolore',
    titoloSeo: 'Epilazione laser a Baranzate · Laser Premium Comfort Zone',
    descSeo:
      'Epilazione laser con Laser Premium Comfort Zone e testa in cristallo di zaffiro raffreddata: sedute confortevoli, prezzi per zona, seduta singola o pacchetto da 10. Baranzate (MI).',
    claim: 'Efficace. E finalmente senza dolore.',
    intro: [
      'Il nuovo Laser Premium Comfort Zone raggiunge la radice e il bulbo pilifero e ne rallenta progressivamente la ricrescita, seduta dopo seduta. La testa in cristallo di zaffiro raffredda la pelle mentre lavora: è questo che rende il trattamento confortevole anche sulle zone più sensibili.',
      'I prezzi sono per dimensione della zona, non per area del corpo: così sai subito quanto spendi. Puoi scegliere la seduta singola o il pacchetto da 10 sedute, più conveniente. Alla prima visita valutiamo insieme pelle, pelo e numero di sedute indicato.',
    ],
    punti: [
      { titolo: 'Zaffiro raffreddato', testo: 'Il manipolo resta freddo sulla pelle per tutta la seduta.' },
      { titolo: 'Prezzo per zona', testo: 'Cinque taglie, dalla piccola alla grande. Niente sorprese.' },
      { titolo: 'Singola o 10 sedute', testo: 'Il pacchetto da 10 costa 100 € in meno di dieci sedute singole.' },
    ],
    foto: 'laser',
    galleria: ['laser-2', 'laser-macchina', 'gambe-massaggio', 'cabina-2'],
    gruppi: [
      {
        titolo: 'Zone',
        nota: 'Prezzo per zona: seduta singola oppure pacchetto da 10 sedute.',
        voci: [
          { nome: 'Zone grandi', prezzo: 105, pack: { n: 10, prezzo: 950 }, desc: 'Gambe intere · petto · schiena · oppure due zone medie.' },
          { nome: 'Zone medio/grandi', prezzo: 80, pack: { n: 10, prezzo: 700 }, desc: 'Braccia intere · cosce.' },
          { nome: 'Zone medie', prezzo: 65, pack: { n: 10, prezzo: 550 }, desc: 'Viso intero · inguine totale · mezza gamba inferiore · braccia · avambracci.' },
          { nome: 'Zone medio/piccole', prezzo: 50, pack: { n: 10, prezzo: 400 }, desc: 'Inguine non sgambato.' },
          { nome: 'Zone piccole', prezzo: 45, pack: { n: 10, prezzo: 350 }, desc: 'Labiale · ascelle · linea alba.' },
        ],
      },
    ],
    faq: [
      { q: 'Quante sedute servono?', a: 'Dipende da zona, tipo di pelo e fototipo: in media un ciclo è di 8–10 sedute, distanziate di alcune settimane, più eventuali richiami. Lo definiamo alla prima visita.' },
      { q: 'Posso farlo d’estate o con la pelle abbronzata?', a: 'Dipende dall’abbronzatura e dalla zona: ne parliamo in consulenza. In generale è meglio evitare l’esposizione al sole prima e dopo la seduta.' },
      { q: 'Come mi preparo alla seduta?', a: 'Rasa la zona con il rasoio il giorno prima ed evita ceretta o epilatore nelle settimane precedenti: il laser ha bisogno del bulbo.' },
    ],
  },
  {
    slug: 'epilazione',
    nome: 'Epilazione',
    breve: 'Cera classica e cera brasiliana',
    titoloSeo: 'Ceretta ed epilazione con cera brasiliana a Baranzate',
    descSeo:
      'Epilazione con cera classica e cera brasiliana per viso e corpo, donna e uomo: gambe, inguine, braccia, schiena, sopracciglia. Listino prezzi completo. Donna Più, Baranzate.',
    claim: 'Veloce, precisa, senza pensieri.',
    intro: [
      'Due metodi, a seconda della zona e della tua pelle. La cera classica è la scelta rapida per le zone ampie. La cera brasiliana si applica calda e si rimuove senza strisce: aderisce al pelo e non alla pelle, per questo è la più indicata per zone delicate come inguine, ascelle e viso, e per i peli corti e resistenti.',
      'Le combinazioni più richieste hanno un prezzo unico, così non devi fare i conti zona per zona. Se cerchi una soluzione più duratura, guarda anche l’epilazione laser.',
    ],
    punti: [
      { titolo: 'Classica', testo: 'Rapida e conveniente sulle zone ampie.' },
      { titolo: 'Brasiliana', testo: 'Più delicata: ideale per zone sensibili e peli corti.' },
      { titolo: 'Donna e uomo', testo: 'Anche petto, schiena e spalle.' },
    ],
    foto: 'gambe-massaggio',
    galleria: ['asciugamano', 'cabina-3', 'olio', 'prodotti'],
    gruppi: [
      {
        titolo: 'Cera classica · corpo',
        voci: [
          { nome: 'Total body', prezzo: 55, desc: 'Gambe + cosce + inguine + ascelle + braccia.' },
          { nome: 'Petto + schiena + spalle', prezzo: 55 },
          { nome: 'Petto + spalle', prezzo: 40 },
          { nome: 'Schiena + spalle', prezzo: 40 },
        ],
      },
      {
        titolo: 'Cera classica · gambe',
        voci: [
          { nome: 'Gambe complete con inguine completo', prezzo: 36, desc: 'Gambe + cosce + inguine completo.' },
          { nome: 'Gambe complete con inguine', prezzo: 33, desc: 'Gambe + cosce + inguine.' },
          { nome: 'Gambe parziali con inguine completo', prezzo: 30, desc: 'Mezza gamba + inguine completo.' },
          { nome: 'Gambe parziali con inguine classico', prezzo: 26, desc: 'Mezza gamba + inguine classico.' },
        ],
      },
      {
        titolo: 'Cera classica · zone singole',
        voci: [
          { nome: 'Inguine completo', prezzo: 19 },
          { nome: 'Viso completo', prezzo: 15, desc: 'Labbra + mento + guance.' },
          { nome: 'Viso parziale', prezzo: 12, desc: 'Labbra + sopracciglia.' },
          { nome: 'Gluteo', prezzo: 10 },
          { nome: 'Sopracciglia', prezzo: 10 },
          { nome: 'Labbra', prezzo: 4 },
        ],
      },
      {
        titolo: 'Cera brasiliana',
        voci: [
          { nome: 'Bikini modellato', prezzo: 50, desc: 'Pube + glutei.' },
          { nome: 'Gamba completa brasiliana', prezzo: 43, desc: 'Gamba + coscia (senza inguine).' },
          { nome: 'Bikini Hollywood', prezzo: 33, desc: 'Pube.' },
          { nome: 'Braccia complete', prezzo: 29 },
          { nome: 'Glutei', prezzo: 20 },
          { nome: 'Bikini classico', prezzo: 20 },
          { nome: 'Avambracci', prezzo: 19 },
          { nome: 'Guance', prezzo: 12 },
          { nome: 'Narici', prezzo: 10 },
          { nome: 'Mento', prezzo: 10 },
          { nome: 'Labbra brasiliana', prezzo: 10 },
        ],
      },
    ],
    faq: [
      { q: 'Quanto deve essere lungo il pelo?', a: 'Per la cera classica circa mezzo centimetro. La brasiliana riesce a prendere anche peli più corti.' },
      { q: 'Classica o brasiliana: quale scelgo?', a: 'Se hai la pelle sensibile o parliamo di inguine, ascelle e viso, meglio la brasiliana. Per gambe e braccia la classica è più rapida. Se hai dubbi, decidiamo insieme in cabina.' },
    ],
  },
  {
    slug: 'massaggi-rituali',
    nome: 'Massaggi & rituali',
    breve: 'Relax, drenanti, campane tibetane',
    titoloSeo: 'Massaggi e rituali benessere a Baranzate',
    descSeo:
      'Massaggio rilassante, linfodrenante Vodder, hot stone, ayurvedico, shiatsu, campane tibetane e rituali Comfort Zone. Centro estetico Donna Più a Baranzate (MI).',
    claim: 'Un’ora in cui non devi fare niente.',
    intro: [
      'I massaggi lavorano sul corpo: sciolgono contratture, riattivano la circolazione, drenano. I rituali aggiungono il resto: profumi, suono, calore, un ritmo studiato per rallentare anche la testa. Dalle pietre calde alle campane tibetane, dal sale himalayano all’aromaterapia, ognuno ha un carattere diverso.',
      'Non sai quale scegliere? Scrivici come ti senti: stanca, contratta, gonfia, in cerca di silenzio. Ti consigliamo noi.',
    ],
    punti: [
      { titolo: 'Per sciogliere', testo: 'Back and Neck, Tranquillity, Hot Stone, Oriental.' },
      { titolo: 'Per drenare', testo: 'Emolinfatico, Vodder, Mediterranean, Salt Massage.' },
      { titolo: 'Per staccare', testo: 'Rituale del sonno, Tibetan Sound, Indian, Arabian.' },
    ],
    foto: 'campane',
    galleria: ['corpo-massaggio', 'campane-2', 'viso-massaggio-3', 'prodotti-2'],
    gruppi: [
      {
        titolo: 'Massaggi',
        voci: [
          { nome: 'Classico emolinfatico', prezzo: 60, desc: 'Massaggio total body ad azione rimodellante e drenante. Dona profondo benessere e leggerezza.' },
          { nome: 'Relax', prezzo: 65, desc: 'Manualità che calmano e inducono uno stato di profondo relax, con musica e fragranze rilassanti.' },
          { nome: 'Linfodrenante metodo Vodder', prezzo: 70, desc: 'Manovre avvolgenti e leggere, a ritmo lento, per stimolare in modo incisivo la circolazione linfatica.' },
        ],
      },
      {
        titolo: 'Rituali',
        voci: [
          { nome: 'Rituale del sonno', prezzo: 70, desc: 'Da fare dopo le 17: agisce su tre percorsi sensoriali diversi, favorisce il sonno e il riequilibrio psico-fisico.' },
          { nome: 'Tranquillity™ Ritual', prezzo: 70, desc: 'Massaggio connettivale aromaterapico. Agisce sulle contratture muscolari e allevia gli stati di tensione.' },
          { nome: 'Comfort Touch', prezzo: 70, desc: 'Armonizzante e riequilibrante, con manualità bioenergetica per una profonda riarmonizzazione posturale.' },
          { nome: 'Aromasoul Ritual Scrub', prezzo: 45, desc: 'Scrub di origine vulcanica e blend aromaterapico per una pelle rinnovata, setosa e nutrita.' },
          { nome: 'Aromasoul Massage', prezzo: 65, desc: 'Massaggio aromaterapico ad azione riducente e rimodellante.' },
          { nome: 'Tibetan Sound Massage', prezzo: 80, desc: 'Rituale esclusivo con campane tibetane originali, per ritrovare l’armonia di corpo, mente e anima.' },
          { nome: 'Salt Massage', prezzo: 70, desc: 'Con sale himalayano: intensa azione purificante e rivitalizzante. Detossina e potenzia i trattamenti rimodellanti.' },
          { nome: 'Hot Stone Massage', prezzo: 70, desc: 'Pietre calde e oli essenziali: allevia il dolore muscolare e favorisce una distensione profonda.' },
          { nome: 'Back and Neck', prezzo: 60, desc: 'Decontratturante per testa, collo e schiena. Molto richiesto anche dalla clientela maschile.' },
          { nome: 'Indian Ritual', prezzo: 70, desc: 'Massaggio ayurvedico per una profonda distensione e un ritrovato equilibrio psico-fisico.' },
          { nome: 'Oriental Ritual', prezzo: 70, desc: 'Massaggio shiatsu con micro-pressioni. Favorisce la circolazione e lo sblocco delle contratture.' },
          { nome: 'Arabian Ritual', prezzo: 70, desc: 'Mindful massage distensivo per recuperare dall’affaticamento e riequilibrare le energie.' },
          { nome: 'Mediterranean Ritual', prezzo: 70, desc: 'Linfo-massaggio ad azione drenante per prevenire e ridurre le stasi linfatiche.' },
        ],
      },
    ],
    faq: [
      { q: 'Posso regalare un massaggio?', a: 'Certo: con la gift card scegli un rituale preciso oppure un importo, e chi la riceve prenota quando vuole.' },
      { q: 'Cos’è il Tibetan Sound Massage?', a: 'Un rituale in cui le vibrazioni delle campane tibetane, appoggiate e suonate vicino al corpo, accompagnano il massaggio e aiutano un rilassamento molto profondo.' },
    ],
  },
  {
    slug: 'mani-piedi',
    nome: 'Mani & piedi',
    breve: 'Manicure, pedicure, semipermanente, gel',
    titoloSeo: 'Manicure, pedicure e semipermanente a Baranzate',
    descSeo:
      'Manicure classica e spa, pedicure estetico, avanzato e spa, smalto semipermanente mani e piedi, gel Biflex. Prezzi e prenotazione WhatsApp. Donna Più, Baranzate.',
    claim: 'I dettagli che si notano subito.',
    intro: [
      'Manicure e pedicure non sono solo smalto: sono cura di unghie, cuticole e pelle. Nella versione spa aggiungiamo scrub, maschera e massaggio, per mani e piedi morbidi oltre che ordinati. Il pedicure avanzato è pensato per chi ha ispessimenti e callosità da trattare con più attenzione.',
      'Per un colore che dura scegli il semipermanente; se vuoi allungare o rinforzare l’unghia c’è il gel Biflex, in versione base o completa.',
    ],
    punti: [
      { titolo: 'Classica o spa', testo: 'La versione spa aggiunge scrub, maschera e massaggio.' },
      { titolo: 'Semipermanente', testo: 'Colore brillante per settimane, mani e piedi.' },
      { titolo: 'Gel Biflex', testo: 'Per rinforzare o allungare l’unghia naturale.' },
    ],
    foto: 'mani',
    galleria: ['olio', 'prodotti', 'reception', 'asciugamano'],
    gruppi: [
      {
        titolo: 'Pedicure',
        voci: [
          { nome: 'Pedicure spa', prezzo: 47, desc: 'Pedicure completo con scrub, maschera e massaggio.' },
          { nome: 'Pedicure avanzato', prezzo: 41, desc: 'Con trattamento mirato di ispessimenti e callosità.' },
          { nome: 'Pedicure estetico', prezzo: 31, desc: 'Taglio, limatura, cuticole e cura della pelle.' },
        ],
      },
      {
        titolo: 'Manicure',
        voci: [
          { nome: 'Manicure spa', prezzo: 25, desc: 'Manicure con scrub, maschera e massaggio.' },
          { nome: 'Manicure classica', prezzo: 17, desc: 'Limatura, cuticole e smalto.' },
        ],
      },
      {
        titolo: 'Biflex',
        voci: [
          { nome: 'Biflex gel completo', prezzo: 60 },
          { nome: 'Biflex gel base', prezzo: 45 },
        ],
      },
      {
        titolo: 'Semipermanente',
        voci: [
          { nome: 'Semipermanente mani', prezzo: 33 },
          { nome: 'Semipermanente piedi', prezzo: 33 },
        ],
      },
    ],
    faq: [
      { q: 'Quanto dura il semipermanente?', a: 'In media due o tre settimane sulle mani, di più sui piedi. Dipende dalla crescita dell’unghia e da quanto la sottoponi a stress.' },
    ],
  },
  {
    slug: 'trucco-ciglia',
    nome: 'Trucco & ciglia',
    breve: 'Sposa, eventi, extension, laminazione',
    titoloSeo: 'Trucco sposa, trucco evento ed extension ciglia a Baranzate',
    descSeo:
      'Trucco sposa, trucco per eventi e cerimonie, extension ciglia e laminazione ciglia a Baranzate. Prenota la prova su WhatsApp con Donna Più centro estetico.',
    claim: 'Tu, nella tua versione migliore.',
    intro: [
      'Un trucco ben fatto non ti cambia: ti somiglia, nella giornata in cui vuoi sentirti al meglio. Per il matrimonio partiamo da una prova, in cui definiamo insieme stile, tenuta e prodotti; per una cerimonia, una laurea o una serata c’è il trucco evento.',
      'Per lo sguardo di tutti i giorni: l’extension ciglia per volume e lunghezza, la laminazione per incurvare e dare intensità alle tue ciglia naturali, senza applicazioni.',
    ],
    punti: [
      { titolo: 'Sposa', testo: 'Prova, studio del look e trucco il giorno del matrimonio.' },
      { titolo: 'Evento', testo: 'Cerimonie, lauree, shooting, serate.' },
      { titolo: 'Ciglia', testo: 'Extension o laminazione: sguardo pronto appena sveglia.' },
    ],
    foto: 'trucco',
    galleria: ['sieri', 'prodotti-retail', 'operatrice-2', 'reception-3'],
    gruppi: [
      {
        voci: [
          { nome: 'Trucco sposa', prezzo: 150, da: true, desc: 'Studio del look e trucco per il giorno del matrimonio.' },
          { nome: 'Trucco evento', prezzo: 60, desc: 'Per cerimonie, feste e occasioni speciali.' },
          { nome: 'Extension ciglia', prezzo: 100, desc: 'Applicazione di ciglia per volume e lunghezza su misura.' },
          { nome: 'Laminazione ciglia', prezzo: 70, desc: 'Incurva, nutre e intensifica le ciglia naturali.' },
        ],
      },
    ],
    faq: [
      { q: 'Quando prenotare il trucco sposa?', a: 'Il prima possibile, soprattutto per i sabati da maggio a settembre. La prova trucco si fa di solito uno o due mesi prima.' },
      { q: 'Quanto dura la laminazione ciglia?', a: 'Circa 6–8 settimane, seguendo il ricambio naturale delle ciglia.' },
    ],
  },
];

export const categoria = (slug: string) => categorie.find((c) => c.slug === slug)!;
