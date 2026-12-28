'use client'

import { Fragment, useState } from 'react'
import { carParks, checkedOn } from '@/resources/data/carParks'
import { useParkingSearch } from './ParkingSearchContext'
import { priceForStay } from '@/resources/utils/parkingPrice'
import SharePark from '@/resources/components/SharePark'
import coordinates from '@/resources/data/coordinates.json'
import { distanceKm, distanceLabel } from '@/resources/utils/nearest'
const money = value => `£${value.toFixed(2)}`

export default function ParkingGuide({ initialParkId = null }) {
  const { query, setQuery } = useParkingSearch()
  const [expandedPark, setExpandedPark] = useState(initialParkId)
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('name')
  const [stayHours, setStayHours] = useState(2)
  const [position, setPosition] = useState(null)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState('')
  function locate() {
    setLocationError('')
    if (!navigator.geolocation || !window.isSecureContext) {
      setLocationError('Location is unavailable in this browser. Use HTTPS, or search by car park name or postcode instead.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(result => {
      setPosition({ latitude: result.coords.latitude, longitude: result.coords.longitude, accuracy: result.coords.accuracy })
      setSort('distance')
      setLocating(false)
    }, error => {
      setLocating(false)
      setLocationError(error.code === 1 ? 'Location permission was not granted. You can still search by name or postcode.' : error.code === 3 ? 'Finding your location timed out. Try again or search by name or postcode.' : 'Your location could not be found. Try again or search by name or postcode.')
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 })
  }
  const ranked = position ? carParks.filter(park => coordinates[park.id]).map(park => ({ ...park, distance: distanceKm(position, coordinates[park.id]) })).sort((a,b) => a.distance - b.distance) : []
  const nearest = ranked[0]
  const distanceFor = park => coordinates[park.id] ? distanceKm(position, coordinates[park.id]) : Infinity
  const filtered = carParks.filter(park => (type === 'All' || park.type === type) && `${park.name} ${park.address}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a,b) => sort === 'distance' && position ? distanceFor(a) - distanceFor(b) : sort === 'name' ? a.name.localeCompare(b.name) : priceForStay(a, stayHours) - priceForStay(b, stayHours) || a.name.localeCompare(b.name))
  const cheapestPrice = filtered.length ? Math.min(...filtered.map(park => priceForStay(park, stayHours))) : null
  return <section id="car-parks" className="guide-directory guide-width">
    <h2>Compare Norwich car parks</h2>
    <p>Choose your stay to find the lowest standard daytime price. Open Details for access, discounts and evening offers.</p>
    <div className="location-toolbar">
      <button type="button" className="nearest-button" onClick={locate} disabled={locating}>{locating ? 'Finding location…' : position ? 'Update location' : 'Use my location'}</button>
      {position && <button className="clear-location" type="button" onClick={() => { setPosition(null); setSort('name'); setLocationError('') }}>Clear location</button>}
      <details className="compact-note"><summary>About location & privacy</summary><div><p>Location is requested only with your permission. Coordinates stay in this page and are not stored or sent to our server.</p><p>Distances are straight-line estimates to council map pins, not verified entrances. Chantry Place and Castle Quarter are excluded until their coordinates are verified. Driving routes may be longer.</p></div></details>
    </div>
    <div className="location-result" aria-live="polite">{locationError && <p className="location-error">{locationError}</p>}{nearest && <p><strong>Nearest: <a href={`#${nearest.id}`} onClick={() => { setQuery(''); setType('All'); setExpandedPark(nearest.id) }}>{nearest.name}</a></strong> · about {distanceLabel(nearest.distance)} in a straight line. Closest of {ranked.length} mapped listings, regardless of filters.{position.accuracy > 100 && ` Location accuracy: approximately ${Math.round(position.accuracy)} m.`}</p>}</div>
    <div className="guide-filters">
      <label>Car park or postcode<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. St Andrews or NR1"/></label>
      <label>How long?<select value={stayHours} onChange={event => { setStayHours(Number(event.target.value)) }}>{[1,2,3,4,5,6].map(hours => <option key={hours} value={hours}>{hours} {hours === 1 ? 'hour' : 'hours'}</option>)}</select></label>
      <label>Car park type<select value={type} onChange={event => setType(event.target.value)}><option>All</option><option>Multi-storey</option><option>Surface</option></select></label>
      <label>Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option value="name">Name (A–Z)</option><option value="price">Cheapest first</option>{position && <option value="distance">Nearest to me</option>}</select></label>
    </div>
    <div className="table-context"><p id="price-note">Standard daytime stay only; excludes evening rates, special offers and Blue Badge discounts.</p><details className="compact-note"><summary>How charges work</summary><div><p>Council city centre daytime charging starts at 5am at surface car parks and 7am at multi-storeys, ending at 6.30pm. Stays crossing into the evening incur both charges.</p><p>Eaton Park charges from 9am to 9pm, except Christmas Day, with up to 4 hours costing £2. Shopping centres have their own tariffs and entry hours. Open Details for each car park’s conditions and Blue Badge concessions.</p></div></details></div>
    <div className="table-scroll" tabIndex="0" role="region" aria-label="Car park price comparison"><table aria-describedby="price-note"><caption className="sr-only">Standard daytime parking charges and opening hours</caption><thead><tr><th scope="col">Car park</th>{position && <th scope="col">Distance</th>}{[1,2,4].map(hours => <th key={hours} scope="col" className={stayHours === hours ? 'selected-price-column' : undefined}>Up to {hours} {hours === 1 ? 'hr' : 'hrs'}</th>)}{![1,2,4].includes(stayHours) && <th scope="col" className="selected-price-column">Up to {stayHours} hrs</th>}<th scope="col">Opening hours</th><th scope="col"><span className="sr-only">Details</span></th></tr></thead><tbody>{filtered.map(park => <Fragment key={park.id}>
      <tr id={park.id}><th scope="row">{park.name}<span>{park.address}</span></th>{position && <td>{coordinates[park.id] ? distanceLabel(distanceFor(park)) : 'Not verified'}</td>}{[1,2,4,...(![1,2,4].includes(stayHours) ? [stayHours] : [])].map(hours => <td key={hours} className={stayHours === hours ? 'stay-price selected-price-column' : undefined}>{money(priceForStay(park,hours))}{sort === 'price' && stayHours === hours && priceForStay(park, stayHours) === cheapestPrice && <span className="lowest-price">Lowest price</span>}</td>)}<td>{park.hours}</td><td><button type="button" className="row-details-toggle" aria-expanded={expandedPark === park.id} aria-controls={`${park.id}-details`} aria-label={`${expandedPark === park.id ? 'Hide' : 'Show'} ${park.name} details`} onClick={() => setExpandedPark(expandedPark === park.id ? null : park.id)}>{expandedPark === park.id ? 'Hide details −' : 'Details +'}</button></td></tr>
      <tr id={`${park.id}-details`} hidden={expandedPark !== park.id} className="inline-details-row"><td colSpan={6 + (position ? 1 : 0) + (![1,2,4].includes(stayHours) ? 1 : 0)}><article className="park-detail"><div className="park-intro"><h3>{park.name}</h3><p>{park.address} · {park.type}<br/>{park.operator}</p><a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(park.address + ', Norwich')}`}>Get directions</a><SharePark park={park}/></div><div><dl><div><dt>Opening hours</dt><dd>{park.hours}, Monday to Sunday{park.id === 'st-giles' ? '. Check with the operator before leaving a vehicle overnight.' : '.'}</dd></div>{park.accessNote && <div><dt>Access</dt><dd>{park.accessNote}</dd></div>}<div><dt>Height limit</dt><dd>{park.height}</dd></div><div><dt>Blue Badge parking</dt><dd>{park.badge}</dd></div></dl><div className="expanded-details"><p>Daytime: {park.chargingPeriod || `${park.start}–6.30pm, every day including bank holidays.`}</p><dl className="tariff-list">{(park.tariffs || park.prices.map((price,index) => [index === 5 ? 'Over 5 hours' : `Up to ${index+1} ${index === 0 ? 'hour' : 'hours'}`,price])).map(([label,price]) => <div key={label}><dt>{label}</dt><dd>{money(price)}</dd></div>)}</dl>{park.evening != null && <p><strong>Evening: {money(park.evening)}</strong>, 6.30pm–{park.end}. {park.eveningNote} {park.id === 'st-giles' && 'The car park closes at 1am.'} Daytime and evening charges are added if your stay crosses the boundary.</p>}{park.extra && <p>{park.extra}</p>}<p><strong>Payment:</strong> {park.payment}</p></div><a className="council-source" href={park.source}>Check {park.name} on the {park.operator === 'Norwich City Council' ? 'council' : 'operator'} website</a></div></article></td></tr>
    </Fragment>)}</tbody></table></div>
    <p className="results-count" role="status">{filtered.length} of {carParks.length} car parks shown{query.trim() && <> for “{query.trim()}”</>}{filtered.length === 0 ? '. Try another name, postcode or type.' : '.'}</p>
    <details className="directory-sources compact-note"><summary>Sources & coverage · checked {checkedOn}</summary><div><p>Sources: <a href="https://www.norwich.gov.uk/parking/find-car-parking-norwich">Norwich City Council</a>, <a href="https://chantryplace.co.uk/plan-your-visit/parking/">Chantry Place</a> and <a href="https://castlequarternorwich.co.uk/parking/">Castle Quarter</a>. Checked {checkedOn}. We cover 14 council listings and three shopping centre car parks, plus the council’s 18 on-street Blue Badge locations below. This is not every car park in Norwich. Check operator information and signs before parking.</p></div></details>
  </section>
}
