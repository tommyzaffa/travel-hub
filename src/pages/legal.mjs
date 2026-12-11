import { COMPANY, P } from '../data.mjs';
import { imgUrl, lines, clock } from '../lib.mjs';

// Privacy, cookie and terms pages: one template, content per language.
// Keep the facts here in step with the site: third-party hosts, storage keys, form provider.
const UPDATED = { en: '11 December 2026', it: '11 dicembre 2026' };

const [lug] = COMPANY.offices;
const ADDRESS = `${COMPANY.legal}, Salita Cuccarello 4b, 6934 Bioggio, ${'{CH}'}`;
const MAIL = `<a href="mailto:${COMPANY.email}">${COMPANY.email}</a>`;

// a block is a string (paragraph) or an array (bullet list)
const render = (sections) =>
  sections
    .map(
      ([h, ...blocks], i) => `
      <section class="legal__s" id="s${i + 1}">
        <h2 class="h4"><span class="label">${String(i + 1).padStart(2, '0')}</span>${h}</h2>
        ${blocks.map((b) => (Array.isArray(b) ? `<ul>${b.map((li) => `<li>${li}</li>`).join('')}</ul>` : `<p>${b}</p>`)).join('\n        ')}
      </section>`
    )
    .join('');

function page(ctx, { kicker, title, lead, sections, meta }) {
  const { t, lang } = ctx;
  const [, nyc] = COMPANY.offices;
  const body = `
<section class="hp hp--legal" data-hero data-theme="night">
  <div class="wrap">
    <div class="hx__top label" data-hero-rest>
      <span><span class="tag">Info</span>${kicker}</span>
      <span class="hx__clocks">${clock(ctx, lug)}${clock(ctx, nyc)}</span>
    </div>
    <h1 class="hp__title"><span class="hp__gate" aria-hidden="true"><span>i</span></span><span class="hp__t">${lines(title)}</span></h1>
    <p class="hp__sub legal__upd" data-hero-rest>${t('Last updated', 'Ultimo aggiornamento')}: ${UPDATED[lang]}</p>
  </div>
</section>

<section class="sec legal">
  <div class="wrap legal__grid">
    <p class="lead legal__lead" data-r>${lead}</p>
    <div class="legal__body">${render(sections)}
    </div>
  </div>
</section>
`;
  return { ...meta, ogImage: imgUrl(P.lofoten, 1200, 0.525), body };
}

/* ---------------- privacy ---------------- */
export function privacy(ctx) {
  const { t, url } = ctx;
  const addr = ADDRESS.replace('{CH}', t('Switzerland', 'Svizzera'));
  const cookies = `<a href="${url('cookies')}">${t('Cookies', 'Cookie')}</a>`;
  const it = [
    ['Titolare del trattamento', `${addr}. IDI ${COMPANY.uid}. Per qualsiasi domanda sui vostri dati: ${MAIL}.`],
    [
      'Quali dati raccogliamo',
      [
        '<strong>Dati di navigazione</strong>: indirizzo IP, data e ora della visita, pagine consultate e tipo di browser, registrati automaticamente dal server che ospita il sito.',
        '<strong>Dati inviati con il modulo di contatto</strong>: nome e cognome, azienda o agenzia, email, telefono, tipo di richiesta, destinazione, periodo, numero di partecipanti e messaggio.',
        '<strong>Dati inviati via email o telefono</strong>: quelli che ci comunicate voi.',
      ],
    ],
    [
      'Perché li usiamo',
      [
        'per rispondere alle vostre richieste e preparare i preventivi;',
        'per organizzare i viaggi e gestire il rapporto commerciale che ne segue;',
        'per far funzionare il sito e proteggerlo da abusi.',
      ],
      'I dati non vengono venduti né ceduti a terzi per scopi pubblicitari.',
    ],
    [
      'Base giuridica',
      'Trattiamo i dati per dare seguito alle vostre richieste prima di un eventuale contratto e per il nostro legittimo interesse a gestire il sito in modo sicuro (art. 6 par. 1 lett. b e f del Regolamento UE 2016/679, GDPR). Per la Svizzera si applica la Legge federale sulla protezione dei dati (LPD).',
    ],
    [
      'Servizi esterni',
      'Per funzionare, il sito si appoggia ad alcuni fornitori esterni:',
      [
        '<strong>Formspree</strong> (Stati Uniti): riceve i dati del modulo di contatto e li inoltra via email a Travel Hub.',
        '<strong>Google Fonts</strong> (Google, Stati Uniti): fornisce i caratteri tipografici e riceve l’indirizzo IP del visitatore.',
        '<strong>cdnjs</strong> (Cloudflare) e <strong>jsDelivr</strong>: forniscono le librerie per le animazioni e ricevono l’indirizzo IP.',
        '<strong>Unsplash</strong>: fornisce le fotografie e riceve l’indirizzo IP.',
        '<strong>Instagram</strong>: il sito contiene solo un link al nostro profilo. Nessun dato viene trasmesso finché non lo cliccate.',
      ],
      'Alcuni di questi fornitori hanno sede negli Stati Uniti: i dati possono quindi essere trattati fuori dalla Svizzera e dall’Unione europea.',
    ],
    [
      'Per quanto tempo',
      'Conserviamo i dati delle richieste per il tempo necessario a gestirle e a seguire l’eventuale rapporto commerciale, oltre che per gli obblighi di legge. I dati di navigazione sono conservati dal fornitore di hosting per un periodo limitato, per ragioni di sicurezza.',
    ],
    [
      'I vostri diritti',
      'Potete chiederci in qualsiasi momento di accedere ai vostri dati, correggerli, cancellarli o limitarne l’uso, opporvi al trattamento e riceverne una copia. Basta scrivere a ' + MAIL + '.',
      'Se ritenete che il trattamento non sia corretto, potete rivolgervi all’Incaricato federale della protezione dei dati e della trasparenza (IFPDT) in Svizzera oppure all’autorità del vostro Paese nell’Unione europea, in Italia il Garante per la protezione dei dati personali.',
    ],
    ['Cookie', `Il sito non usa cookie. I dettagli sono nella pagina ${cookies}.`],
    ['Modifiche', 'Possiamo aggiornare questa informativa. La data dell’ultima modifica è indicata in alto.'],
  ];
  const en = [
    ['Data controller', `${addr}. UID ${COMPANY.uid}. For any question about your data: ${MAIL}.`],
    [
      'What data we collect',
      [
        '<strong>Browsing data</strong>: IP address, date and time of the visit, pages viewed and browser type, logged automatically by the server that hosts the site.',
        '<strong>Data sent with the contact form</strong>: name and surname, company or agency, email, phone, type of request, destination, travel period, number of travellers and message.',
        '<strong>Data sent by email or phone</strong>: whatever you choose to share with us.',
      ],
    ],
    [
      'Why we use it',
      [
        'to answer your requests and prepare quotes;',
        'to organise trips and manage the business relationship that follows;',
        'to keep the site running and protect it from misuse.',
      ],
      'Your data is never sold or passed to third parties for advertising.',
    ],
    [
      'Legal basis',
      'We process data to act on your requests before any contract and in our legitimate interest in running the site securely (Art. 6(1)(b) and (f) of Regulation (EU) 2016/679, GDPR). In Switzerland, the Federal Act on Data Protection (FADP) applies.',
    ],
    [
      'Third-party services',
      'The site relies on a few external providers:',
      [
        '<strong>Formspree</strong> (United States): receives the contact form data and forwards it to Travel Hub by email.',
        '<strong>Google Fonts</strong> (Google, United States): serves the typefaces and receives the visitor’s IP address.',
        '<strong>cdnjs</strong> (Cloudflare) and <strong>jsDelivr</strong>: serve the animation libraries and receive the IP address.',
        '<strong>Unsplash</strong>: serves the photographs and receives the IP address.',
        '<strong>Instagram</strong>: the site only links to our profile. No data is sent until you click the link.',
      ],
      'Some of these providers are based in the United States, so data may be processed outside Switzerland and the European Union.',
    ],
    [
      'How long we keep it',
      'We keep request data for as long as needed to handle the request and any business relationship that follows, and as required by law. Browsing data is kept by the hosting provider for a limited period, for security reasons.',
    ],
    [
      'Your rights',
      'You can ask us at any time to access, correct or delete your data, restrict or object to its use, or receive a copy of it. Just write to ' + MAIL + '.',
      'If you believe your data is not being handled correctly, you can contact the Swiss Federal Data Protection and Information Commissioner (FDPIC) or the supervisory authority of your country in the European Union.',
    ],
    ['Cookies', `The site does not use cookies. See the ${cookies} page for details.`],
    ['Changes', 'We may update this policy. The date of the latest change is shown at the top.'],
  ];
  return page(ctx, {
    kicker: t('Privacy policy', 'Informativa privacy'),
    title: [t('Privacy', 'Privacy')],
    lead: t(
      'How Travel Hub handles the personal data of people who visit this site or contact us.',
      'Come Travel Hub tratta i dati personali di chi visita questo sito o ci contatta.'
    ),
    sections: t(en, it),
    meta: {
      title: t('Privacy policy | Travel Hub', 'Informativa privacy | Travel Hub'),
      description: t('How Travel Hub handles personal data collected through this website.', 'Come Travel Hub tratta i dati personali raccolti tramite questo sito.'),
    },
  });
}

/* ---------------- cookies ---------------- */
export function cookies(ctx) {
  const { t, url } = ctx;
  const priv = `<a href="${url('privacy')}">${t('privacy policy', 'informativa privacy')}</a>`;
  const it = [
    ['Nessun cookie', 'Il sito non installa cookie: né tecnici, né statistici, né pubblicitari. Per questo non vi chiediamo alcun consenso.'],
    [
      'Memoria del browser',
      'Per alcune funzioni il sito salva piccole informazioni nella memoria del vostro browser. Non contengono dati personali e non vengono inviate a nessuno.',
      [
        '<strong>th-lang</strong>: la lingua che avete scelto, per mostrarvi il sito sempre in quella lingua. Resta finché non la cancellate.',
        '<strong>th-intro</strong> e <strong>th-nav</strong>: ricordano che avete già visto l’animazione iniziale e gestiscono il passaggio animato da una pagina all’altra. Si cancellano quando chiudete la scheda.',
      ],
    ],
    [
      'Risorse esterne',
      `Caratteri tipografici, librerie per le animazioni e fotografie vengono caricati da server esterni (Google Fonts, cdnjs, jsDelivr, Unsplash). Queste risorse non installano cookie, ma i server ricevono il vostro indirizzo IP, come descritto nell’${priv}.`,
    ],
    ['Come cancellare i dati', 'Potete cancellare in qualsiasi momento i dati salvati dal sito dalle impostazioni del vostro browser, alla voce dedicata ai dati dei siti web.'],
  ];
  const en = [
    ['No cookies', 'The site sets no cookies: no technical, analytics or advertising cookies. That is why we do not ask for your consent.'],
    [
      'Browser storage',
      'For a few features the site saves small pieces of information in your browser’s storage. They contain no personal data and are not sent anywhere.',
      [
        '<strong>th-lang</strong>: the language you chose, so the site always opens in that language. It stays until you delete it.',
        '<strong>th-intro</strong> and <strong>th-nav</strong>: remember that you have already seen the opening animation and handle the animated transition between pages. They are deleted when you close the tab.',
      ],
    ],
    [
      'External resources',
      `Typefaces, animation libraries and photographs are loaded from external servers (Google Fonts, cdnjs, jsDelivr, Unsplash). These resources set no cookies, but the servers receive your IP address, as explained in the ${priv}.`,
    ],
    ['How to delete this data', 'You can delete the data saved by the site at any time from your browser settings, in the section for website data.'],
  ];
  return page(ctx, {
    kicker: t('Cookie policy', 'Cookie policy'),
    title: [t('Cookies', 'Cookie')],
    lead: t('This site uses no cookies. Here is what it stores in your browser, and why.', 'Questo sito non usa cookie. Ecco cosa salva nel vostro browser, e perché.'),
    sections: t(en, it),
    meta: {
      title: t('Cookie policy | Travel Hub', 'Cookie policy | Travel Hub'),
      description: t('The Travel Hub website uses no cookies. What it stores in the browser and why.', 'Il sito di Travel Hub non usa cookie. Cosa salva nel browser e perché.'),
    },
  });
}

/* ---------------- terms of use ---------------- */
export function terms(ctx) {
  const { t, url } = ctx;
  const addr = ADDRESS.replace('{CH}', t('Switzerland', 'Svizzera'));
  const priv = `<a href="${url('privacy')}">${t('privacy policy', 'informativa privacy')}</a>`;
  const it = [
    ['Chi gestisce il sito', `${addr}. IDI ${COMPANY.uid}. Email ${MAIL}.`],
    ['A chi si rivolge', 'Il sito presenta i servizi di Travel Hub agli operatori professionali del turismo: agenzie di viaggio, tour operator, associazioni e aziende.'],
    [
      'Contenuti',
      'Itinerari, durate, distanze, descrizioni e immagini sono indicativi e servono a presentare le nostre proposte. Disponibilità, prezzi e condizioni di ogni viaggio sono definiti nel preventivo e nel contratto. I contenuti del sito non costituiscono un’offerta vincolante.',
    ],
    ['Richieste di preventivo', 'Inviare una richiesta tramite il modulo o via email non comporta alcun impegno, né per voi né per Travel Hub.'],
    [
      'Proprietà intellettuale',
      `Testi, logo e grafica appartengono a ${COMPANY.legal}. Le fotografie provengono da Unsplash e sono usate secondo la Unsplash License. Non è consentito riprodurre i contenuti del sito senza la nostra autorizzazione scritta.`,
    ],
    ['Link esterni', 'Il sito contiene link ad altri siti. Travel Hub non è responsabile dei loro contenuti né del modo in cui trattano i dati.'],
    [
      'Responsabilità',
      `Curiamo i contenuti con attenzione, ma non possiamo garantire che siano sempre completi e aggiornati. Nei limiti consentiti dalla legge, ${COMPANY.legal} non risponde di danni derivanti dall’uso del sito o dall’impossibilità di accedervi.`,
    ],
    ['Dati personali', `Il trattamento dei dati personali è descritto nell’${priv}.`],
    ['Modifiche', 'Possiamo aggiornare queste condizioni. La data dell’ultima modifica è indicata in alto.'],
    ['Legge applicabile e foro', `Queste condizioni sono regolate dal diritto svizzero. Il foro competente è quello della sede di ${COMPANY.legal}, salvo diverse norme imperative.`],
  ];
  const en = [
    ['Who runs the site', `${addr}. UID ${COMPANY.uid}. Email ${MAIL}.`],
    ['Who it is for', 'The site presents Travel Hub’s services to travel trade professionals: travel agencies, tour operators, associations and companies.'],
    [
      'Content',
      'Itineraries, durations, distances, descriptions and images are indicative and serve to present our proposals. Availability, prices and conditions for each trip are set out in the quote and the contract. Nothing on the site is a binding offer.',
    ],
    ['Quote requests', 'Sending a request through the form or by email creates no obligation, either for you or for Travel Hub.'],
    [
      'Intellectual property',
      `Texts, logo and graphics belong to ${COMPANY.legal}. Photographs come from Unsplash and are used under the Unsplash License. The site’s content may not be reproduced without our written permission.`,
    ],
    ['External links', 'The site links to other websites. Travel Hub is not responsible for their content or for how they handle data.'],
    [
      'Liability',
      `We take care over the content but cannot guarantee that it is always complete and up to date. To the extent permitted by law, ${COMPANY.legal} accepts no liability for damage arising from use of the site or from being unable to access it.`,
    ],
    ['Personal data', `How we handle personal data is described in the ${priv}.`],
    ['Changes', 'We may update these terms. The date of the latest change is shown at the top.'],
    ['Governing law and jurisdiction', `These terms are governed by Swiss law. The place of jurisdiction is the registered office of ${COMPANY.legal}, unless mandatory law provides otherwise.`],
  ];
  return page(ctx, {
    kicker: t('Terms of use', 'Condizioni d’uso'),
    title: t(['Terms', 'of use'], ['Condizioni', 'd’uso']),
    lead: t('The rules for using this website.', 'Le regole per l’uso di questo sito.'),
    sections: t(en, it),
    meta: {
      title: t('Terms of use | Travel Hub', 'Condizioni d’uso | Travel Hub'),
      description: t('Terms of use of the Travel Hub website.', 'Condizioni d’uso del sito di Travel Hub.'),
    },
  });
}
