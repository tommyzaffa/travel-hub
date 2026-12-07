import { P } from '../data.mjs';
import { img, imgUrl, ctaBand, pageHero } from '../lib.mjs';

// "4/3" (w/h) -> 0.75 (h/w)
const hw = (r) => {
  const [a, b] = r.split('/').map(Number);
  return b / a;
};

// shared with the home page teaser (same order, same anchors #svc-1 … #svc-9)
export const SERVICES = ({ t }) => [
  { img: P.groupWalk, r: '4/3', title: t('Small group tours', 'Small group tour'), text: t('Tried-and-tested itineraries for small groups, with a tour leader and everything included.', 'Itinerari collaudati per piccoli gruppi, con accompagnatore e tutto incluso.'), alt: t('A small group of travellers on a mountain trail', 'Un piccolo gruppo di viaggiatori su un sentiero di montagna') },
  { img: P.hotel, r: '4/5', title: t('Accommodation', 'Alloggi'), text: t('Hotels and lodges we’ve seen for ourselves, at direct rates.', 'Hotel e lodge visti di persona, a tariffe dirette.'), alt: t('Hotel lobby with designer furniture', 'Hall di un hotel con arredi di design') },
  { img: P.coach, r: '1/1', title: t('Transfers & transport', 'Transfer e trasporti'), text: t('Coaches, trains, ferries, domestic flights: every connection in its place.', 'Pullman, treni, traghetti, voli interni: ogni spostamento al suo posto.'), alt: t('A coach on a winding road', 'Un pullman su una strada tra le colline') },
  { img: P.cityGroup, r: '1/1', title: t('Guides & tour leaders', 'Guide e accompagnatori'), text: t('Local guides and tour leaders who speak your clients’ language.', 'Guide del posto e accompagnatori che parlano la lingua dei vostri clienti.'), alt: t('A group visiting a city on foot', 'Un gruppo in visita a piedi in città') },
  { img: P.airport, r: '1/1', title: t('Travel assistance', 'Assistenza in viaggio'), text: t('A friendly voice before departure and for the whole journey.', 'Una voce amica prima della partenza e per tutto il viaggio.'), alt: t('Travellers with luggage in an airport terminal', 'Viaggiatori con bagagli in un terminal') },
  { img: P.grandCanyon2, r: '3/2', title: t('Activities & attractions', 'Attività e attrazioni'), text: t('Tickets, shows, excursions and helicopter flights: the moments people remember.', 'Biglietti, spettacoli, escursioni e sorvoli in elicottero: i momenti che restano.'), alt: t('The Grand Canyon at sunset', 'Il Grand Canyon al tramonto') },
  { img: P.diner, r: '3/2', title: t('Meals', 'Pranzi e cene'), text: t('From a roadside diner to a gala dinner: the table is always ready.', 'Dal diner lungo la strada alla cena di gala: la tavola è sempre pronta.'), alt: t('A classic American diner lit up at night', 'Un classico diner americano illuminato di sera') },
  { img: P.gala, r: '4/3', title: t('Incentives & business travel', 'Incentive e viaggi aziendali'), text: t('Incentive trips, events and conventions your team will talk about for years.', 'Viaggi premio, eventi e convention di cui il team parlerà a lungo.'), alt: t('A long table set for a gala dinner', 'Un lungo tavolo apparecchiato per una cena di gala') },
  { img: P.desertRoad, r: '3/2', title: t('Self-drive & private tours', 'Self-drive e tour privati'), text: t('Car, hotels and route all arranged, for couples and families too. All that’s left is the road.', 'Auto, hotel e itinerario pronti, anche per coppie e famiglie. A loro resta solo la strada.'), alt: t('A straight road towards Monument Valley', 'Una strada dritta verso la Monument Valley') },
];

export default function services(ctx) {
  const { t } = ctx;
  const list = SERVICES(ctx);
  const clients = [
    t('Travel agencies', 'Agenzie di viaggio'),
    t('Tour operators', 'Tour operator'),
    t('Associations & clubs', 'Associazioni e circoli'),
    t('Companies', 'Aziende'),
  ];

  const body = `
${pageHero(ctx, {
  gate: 'B',
  kicker: t('What we do', 'Cosa facciamo'),
  title: t(['One Stop Shop', 'for all your', 'group needs'], ['Tutto per', 'il vostro gruppo,', 'in un unico posto']),
  sub: t('Nine services, one journey: from the first hotel to the last transfer.', 'Nove servizi, un solo viaggio: dal primo hotel all’ultimo transfer.'),
  image: P.van,
  alt: t('A yellow van on a desert road among red rocks', 'Un van giallo su una strada nel deserto tra le rocce rosse'),
  jump: [['#services', t('Services', 'Servizi')], ['#clients', t('Who we work with', 'Per chi lavoriamo')]],
})}

<section class="sec services" id="services">
  <div class="wrap">
    <div class="svc">
      ${list
        .map(
          (s, i) => `
      <article class="svc__item" id="svc-${i + 1}" data-r>
        <figure class="svc__fig" style="--r:${s.r}" data-clip>${img(s.img, { w: 1400, ratio: hw(s.r), sizes: '(max-width: 760px) 100vw, 45vw', alt: s.alt })}</figure>
        <div class="svc__meta">
          <span class="label">${String(i + 1).padStart(2, '0')}</span>
          <div><h2 class="h4">${s.title}</h2><p class="mute">${s.text}</p></div>
        </div>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="sec sec--grey clients" id="clients">
  <div class="wrap">
    <p class="label clients__label" data-r>${t('Who we work with', 'Per chi lavoriamo')}</p>
    <ul class="clients__list">
      ${clients.map((c) => `<li data-r>${c}</li>`).join('')}
    </ul>
  </div>
</section>

${ctaBand(ctx)}
`;

  return {
    title: t('What we do — One Stop Shop for all your group needs | Travel Hub', 'Cosa facciamo — Tutto per il vostro gruppo, in un unico posto | Travel Hub'),
    description: t(
      'Small group tours, accommodation, transport, guides, travel assistance, activities, meals, incentives and self-drive tours: everything your group needs, in one place.',
      'Small group tour, alloggi, trasporti, guide, assistenza in viaggio, attività, pranzi e cene, incentive e self-drive: tutto per il vostro gruppo, in un unico posto.'
    ),
    ogImage: imgUrl(P.van, 1200, 0.525),
    body,
  };
}
