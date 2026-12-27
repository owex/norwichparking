const council = 'https://www.norwich.gov.uk/parking/find-car-parking-norwich/'
export const checkedOn = '27 December 2026'
export const carParks = [
  { id: 'barn-road', name: 'Barn Road', address: 'St Swithins Road, NR2 4SZ', type: 'Surface', hours: 'Open 24 hours', height: 'Not stated by the council', prices: [2.30, 3.30, 5.10, 6.90, 7.40, 7.80], start: '5am', evening: 3.40, end: '5am', eveningNote: 'Evening tickets remain valid until 9am the following day.', badge: 'Five Blue Badge spaces, with free Blue Badge parking.', payment: 'Contactless, chip and PIN, Apple Pay and Google Pay. One machine accepts coins.', source: council + 'barn-road-car-park' },
  { id: 'chantry', name: 'Chantry', address: 'Theatre Street, NR2 1RG', type: 'Surface', hours: 'Open 24 hours', height: 'Not stated by the council', prices: [2.60, 5, 7.60, 10.10, 12.60, 22.90], start: '5am', evening: 3.50, end: '5am', eveningNote: 'Evening tickets remain valid until 7am the following day.', badge: 'Four Blue Badge spaces. An extra hour free for each hour purchased.', payment: 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.', source: council + 'chantry-car-park' },
  { id: 'rose-lane', name: 'Rose Lane', address: 'Mountergate, NR1 1PY', type: 'Multi-storey', hours: 'Open 24 hours', height: '2.3m', prices: [2.20, 4.10, 5.50, 7.90, 8.10, 9], start: '7am', evening: 3.30, end: '7am', badge: '36 Blue Badge spaces. A 50% discount is available: have your ticket and badge validated at the kiosk before paying.', payment: 'Cash, credit/debit card and contactless.', extra: 'A £10 rate covers up to 24 hours for entry between Friday 6am and Monday 6pm. Extra charges apply if the stay exceeds 24 hours, begins before that window or ends after Monday 6pm. Check the council’s full conditions.', source: council + 'rose-lane-multi-storey-car-park' },
  { id: 'st-andrews', name: 'St Andrews', address: '5 Duke Street, NR3 3AJ', type: 'Multi-storey', hours: 'Open 24 hours', height: '2.3m; roof level 1.55m', prices: [2.30, 4.40, 6.60, 8.80, 9.90, 11], start: '7am', evening: 3.30, end: '7am', badge: '52 Blue Badge spaces. A 50% discount is available: have your ticket and badge validated at the kiosk before paying.', payment: 'Cash, credit/debit card and contactless.', source: council + 'st-andrews-multi-storey-car-park' },
  { id: 'st-giles', name: 'St Giles', address: '25 St Giles Street, NR2 1JL', type: 'Multi-storey', hours: '7am–1am, every day', height: '1.9m', prices: [2.30, 4.40, 6.60, 8.80, 10.80, 16.40], start: '7am', evening: 3.40, end: '7am', badge: '11 Blue Badge spaces. A 50% discount is available: have your ticket and badge validated at the kiosk before paying.', payment: 'Cash, credit/debit card and contactless.', source: council + 'st-giles-multi-storey-car-park' },
]

const surfaceParks = [
  ['chapel-field-east', 'Chapel Field East', 'Chapel Field Road, NR2 1RL', [2.5,4.9,7.4,9.9,12.3,22.4], 3.4, 'One Blue Badge space. An extra hour free for each hour purchased.', 'Coins, contactless card, Apple Pay and Google Pay.'],
  ['colegate', 'Colegate', 'Golden Dog Lane, NR3 1HS', [2.3,3.9,5.7,7.6,9.5,10], 3.4, 'Five Blue Badge spaces, with free Blue Badge parking.', 'Chip and PIN, Apple Pay and Google Pay. One machine accepts coins.'],
  ['monastery-court', 'Monastery Court', 'Elm Hill, NR3 1HN', [2.5,4.9,7.3,9.9,12.3,22.4], 3.4, 'Three Blue Badge spaces, with free Blue Badge parking.', 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.'],
  ['pottergate', 'Pottergate', '34 Pottergate, NR2 1DX', [2.6,5,7.6,10.1,12.6,22.9], 3.5, 'Two Blue Badge spaces. An extra hour free for each hour purchased.', 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.'],
  ['queens-road', 'Queens Road', 'Queens Road, NR1 3PG', [2.3,3.9,5.8,7.7,9.6,9.7], 3.4, 'Three Blue Badge spaces, with free Blue Badge parking.', 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.'],
  ['rouen-road', 'Rouen Road', 'Rouen Road, NR1 1QU', [2.3,3.3,5.2,7,7.3,7.6], 3.4, 'Nine Blue Badge spaces. An extra hour free for each hour purchased.', 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.'],
  ['st-crispins', 'St Crispins', 'Chatham Street, NR3 3DN', [2.3,3.3,5,6.8,7.3,7.4], 3.4, 'Four Blue Badge spaces. An extra hour free for each hour purchased.', 'Coins, contactless card, Apple Pay and Google Pay.'],
  ['westwick-street', 'Westwick Street', 'Westwick Street, NR2 4SZ', [2.3,3.3,5.1,6.9,7.4,7.8], 3.4, 'Three Blue Badge spaces, with free Blue Badge parking.', 'Contactless card, Apple Pay and Google Pay. One machine accepts coins.'],
]
carParks.push(...surfaceParks.map(([id,name,address,prices,evening,badge,payment]) => ({id,name,address,prices,evening,badge,payment,type:'Surface',hours:'Open 24 hours',height:'Not stated by the council',start:'5am',end:'5am',eveningNote:'Evening tickets remain valid until 9am the following day.',source:council+id+'-car-park'})))

export const eatonPark = { name: 'Eaton Park', address: 'South Park Avenue, NR4 7AU', source: council + 'eaton-park-car-parks' }

// Dedicated Blue Badge locations listed across all four council directory pages.
export const blueBadgeStreets = [
 ['All Saints Green (AVIVA)', 'NR1 3LY', 'all-saints-green-street-parking-aviva'],
 ['All Saints Green (John Lewis)', 'NR1 3LX', 'all-saints-green-street-parking-john-lewis'],
 ['Bank Plain', 'NR2 4SF', 'bank-plain-street-parking'],
 ['Bank Street', 'NR2 4SE', 'bank-street-street-parking'],
 ['Ber Street', 'NR1 3EU', 'ber-street-street-parking'],
 ['Bethel Street', 'NR2 1NR', 'bethel-street-street-parking'],
 ['Brigg Street', 'NR2 1QN', 'brigg-street-street-parking'],
 ['Cathedral Street', 'NR1 1LX', 'cathedral-street-street-parking'],
 ['Cowgate', 'NR3 1SZ', 'cowgate-street-parking'],
 ['Gentleman’s Walk', 'NR2 1NA', 'gentlemans-walk-street-parking'],
 ['King Street', 'NR1 1PD', 'king-street-street-parking'],
 ['London Street', 'NR2 1LH', 'london-street-street-parking'],
 ['Mandela Close', 'NR3 3AQ', 'mandela-close-street-parking'],
 ['Opie Street', 'NR2 1LA', 'opie-street-street-parking'],
 ['Princes Street', 'NR3 1AZ', 'princes-street-street-parking'],
 ['Rouen Road', 'NR1 1RB', 'rouen-road-street-parking'],
 ['St Benedicts Street', 'NR2 4AB', 'st-benedicts-street-street-parking'],
 ['St Georges Street', 'NR3 1AB', 'st-georges-street-street-parking'],
].map(([name,postcode,slug]) => ({name,postcode,source:council+slug}))

carParks.push({
  id: 'eaton-park', name: eatonPark.name, address: eatonPark.address,
  source: eatonPark.source, type: 'Surface', hours: '9am–9pm, except Christmas Day',
  height: 'Not stated by the council', prices: [2,2,2,2,5,6],
  chargingPeriod: '9am–9pm, every day except Christmas Day.',
  tariffs: [['Up to 4 hours',2],['Up to 5 hours',5],['Up to 6 hours',6],['Over 6 hours',8]],
  badge: 'Free Blue Badge parking.', payment: 'Contactless only. Cash is not accepted.',
  extra: 'There are two car parks, one at each end of Eaton Park. The council publishes one map pin for the listing.',
})

const councilChantry = carParks.find(park => park.id === 'chantry')
councilChantry.name = 'Chantry (Theatre Street)'
councilChantry.extra = 'This council pay-and-display car park is separate from the Chantry Place shopping centre car park on Chapelfield Road.'
for (const park of carParks) park.operator = 'Norwich City Council'

carParks.push({
  id: 'chantry-place', name: 'Chantry Place shopping centre', operator: 'Chantry Place',
  address: 'Chapelfield Road, NR2 1SF', type: 'Multi-storey',
  hours: 'Entry Mon–Sat 8.30am–8pm; Sun 9.30am–8pm',
  accessNote: 'Vehicles can exit at any time. After centre closing, pedestrian access is via Chantry Road; use the intercom if the doors are locked.',
  height: '2.2m', prices: [1.85,3.70,5.55,7.40,11.10,11.10],
  chargingPeriod: 'Standard duration tariff. The separate late-entry and early-hours rates are explained below.',
  tariffs: [['Up to 1 hour',1.85],['1–2 hours',3.70],['2–3 hours',5.55],['3–4 hours',7.40],['4–6 hours',11.10],['6–8 hours',17.50],['Over 8 hours (maximum 24-hour charge)',25]],
  badge: '43 disabled spaces. Display a valid Blue Badge. The operator does not state a parking discount on this page.',
  payment: 'Card-only machines; ANPR records entry. Online automatic payment and evening prepayment are also available from the operator.',
  extra: 'Separate from Chantry (Theatre Street). Entry at or after 3pm with exit by 1am costs £3.60; outside those conditions standard tariffs apply. The page also lists a £12 early-hours rate for 1am–6am.',
  source: 'https://chantryplace.co.uk/plan-your-visit/parking/',
})

for (const [number,address,bays] of [[1,'Market Avenue, NR1 3JQ',25],[2,'Farmers Avenue, Norwich',5]]) {
  carParks.push({
    id: `castle-quarter-${number}`, name: `Castle Quarter car park ${number}`, operator: 'Castle Quarter',
    address, type:'Multi-storey', hours: '7am–midnight', height:'2m',
    prices:[2,3.75,5.75,7.50,11,11],
    chargingPeriod: 'Standard duration tariff; an evening rate applies after 5pm.',
    tariffs:[['Up to 1 hour',2],['1–2 hours',3.75],['2–3 hours',5.75],['3–4 hours',7.50],['4–6 hours',11],['6–8 hours',18.50],['Over 8 hours',26]],
    badge: `${bays} disabled spaces. The operator does not state a parking discount on this page.`,
    payment:'Card-only ticket machines.',
    extra:'Evening parking after 5pm costs £3. If you arrive before 5pm, the hourly charge is added. No overnight parking; check the operator’s access restrictions before travel.' + (number === 2 ? ' PureGym members have separate 24-hour access.' : ''),
    source:'https://castlequarternorwich.co.uk/parking/',
  })
}
