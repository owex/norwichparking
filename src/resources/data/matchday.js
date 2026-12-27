export const matchdaySources = {
  clubParking: 'https://www.canaries.co.uk/car-parking',
  clubTravel: 'https://www.canaries.co.uk/club/getting-to-carrow-road',
  clubAccess: 'https://files.canaries.co.uk/web/accessstatement.pdf#page=8',
  rcp: 'https://www.rcpparking.com/index.php/node/2223',
}

// Event-specific options do not belong in the normal hourly-price comparison.
export const matchdayParking = [
  {
    id: 'county-hall', name: 'County Hall', address: 'Martineau Lane, Norwich, NR1 2DW',
    price: '£6 in the club’s 2025/26 guide',
    note: 'Matchday parking listed by Norwich City. No advance booking in that guide. Confirm availability and payment for your fixture.',
    source: matchdaySources.clubAccess,
    directions: 'County Hall matchday parking, Martineau Lane, Norwich NR1 2DW',
  },
  {
    id: 'trowse-matchday', name: 'Trowse matchday car park', address: 'Trowse, Norwich, NR1 2EG',
    price: '£5 in the club’s 2025/26 guide',
    note: 'Use the club’s route map to identify the matchday entrance. The postcode covers a wider area; we have not verified an exact entrance pin. Confirm operation and payment before travelling.',
    source: matchdaySources.clubAccess,
  },
]
