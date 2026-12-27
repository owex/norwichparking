import Link from 'next/link'
import GuidePage from '@/resources/layout/GuideChrome'
import { blueBadgeStreets, carParks, checkedOn } from '@/resources/data/carParks'

export const metadata = { title: 'Blue Badge Parking in Norwich | Car Parks & On-Street Bays', description: 'Compare Norwich council car park Blue Badge concessions and find 18 dedicated on-street locations, with links to current council rules.', alternates: { canonical: '/blue-badge' } }

export default function BlueBadge() {
  return <GuidePage title="Blue Badge parking in Norwich" intro="Concessions vary between car parks. Check the rules for your chosen location before paying or leaving your vehicle.">
    <h2>Car park concessions</h2><p>Some council car parks offer free parking, some provide extra time and others require ticket validation for a discount. A Blue Badge does not mean all Norwich parking is free.</p>
    <div className="table-scroll" tabIndex="0" role="region" aria-label="Council car park Blue Badge concessions"><table><thead><tr><th scope="col">Car park</th><th scope="col">Blue Badge arrangements</th></tr></thead><tbody>{carParks.filter(park => park.operator === 'Norwich City Council').map(park => <tr key={park.id}><th scope="row"><Link href={`/?park=${park.id}#${park.id}`}>{park.name}</Link></th><td className="concession-text">{park.badge}</td></tr>)}</tbody></table></div>
    <p>For shopping centre car parks, check the operator’s terms. A reserved disabled bay does not automatically include a discount. <Link href="/#car-parks">See all car park details</Link>.</p>
    <section id="on-street-blue-badge"><h2>On-street Blue Badge bays</h2><p>The council directory lists these 18 dedicated locations. Each link includes the council’s bay information, restrictions and access details. Check signs when you arrive.</p><ul className="street-list">{blueBadgeStreets.map(street => <li key={street.source}><a href={street.source}>{street.name}</a><span>{street.postcode}</span></li>)}</ul></section>
    <h2>If you cannot use a payment machine</h2><p>The council has a separate arrangement for eligible Blue Badge holders who cannot use its payment machines because of their disability. Registration and reporting requirements apply; read the council’s instructions rather than assuming you can park without a ticket.</p><p><a href="https://www.norwich.gov.uk/parking/blue-badge-parking-scheme">Read the council’s Blue Badge scheme and payment guidance</a>.</p>
    <h2>Visiting Carrow Road?</h2><p>For football, check the club’s current accessibility and transport arrangements. <Link href="/matchday-parking#accessible-matchdays">Read the matchday accessibility guidance</Link>.</p>
    <p className="source-note">Source: <a href="https://www.norwich.gov.uk/parking/find-car-parking-norwich">Norwich City Council parking directory</a> and its Blue Badge guidance, checked {checkedOn}. Follow current signs and operator instructions. Listings do not guarantee a space or a suitable step-free route.</p>
  </GuidePage>
}
