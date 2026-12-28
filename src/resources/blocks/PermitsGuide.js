const base = 'https://www.parkingoperations.co.uk/permits/norwich/'
const permits = [
  ['Resident, visitor and housing permits', 'Check whether your address qualifies, what evidence you need and which visitor permit options are available.', 'resident-visitor-permits/'],
  ['Care and childcare permits', 'Permit options for eligible households receiving care or childcare at home.', 'care-permits/'],
  ['Business and organisation permits', 'Check the business permit types and their conditions before applying.', 'business-permits/'],
  ['Car park season tickets', 'Find the current season ticket options and application information.', 'season-tickets-other-permits/'],
  ['Trader permits and business scratchcards', 'See the options and conditions for trade work and business visits.', 'dispensations-and-trader-permits/'],
  ['Hotel and guest house permits', 'Permit information for accommodation businesses.', 'hotel-guest-house-permits/'],
  ['Property renovation permits', 'Check the permit requirements for property renovation work.', 'property-renovation-permit/'],
]

export default function PermitsGuide({ standalone = false }) {
  return <section className={standalone ? "permits-guide" : "guide-width additional-parking permits-guide"} id="permits">
    {!standalone && <h2>Parking permits in Norwich</h2>}
    <p>Norwich permit applications and renewals are handled by Parking Operations through MiPermit. Start with the guidance for your permit type to check eligibility, evidence and current fees.</p>
    <div className="permit-start"><div><h3>Applying for the first time?</h3><p>Check your address before applying for a resident or visitor permit. Living in a controlled parking zone does not automatically make a property eligible.</p><a href="https://www.norwich.gov.uk/homepage/find-local-services-and-community-resources#parking">Check your address with the council</a></div><div><h3>Renewing an existing permit?</h3><p>Use Parking Operations’ MiPermit instructions to access your account and renew. An application receipt is not confirmation that a permit is active.</p><a href="https://www.parkingoperations.co.uk/permits/mipermit/using-mipermit/">MiPermit access and renewal guidance</a></div></div>
    <h3 className="permit-types-title">Find your permit type</h3><ul className="permit-list">{permits.map(([name,description,path]) => <li key={path}><h4><a href={base+path}>{name}</a></h4><p>{description}</p></li>)}</ul>
    <p className="source-note">Source: <a href="https://www.parkingoperations.co.uk/about-us/norwich/">Parking Operations’ Norwich permit information</a>, checked 27 December 2026. Applications and payments take place on the official service.</p>
  </section>
}
