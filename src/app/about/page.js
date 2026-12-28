import Link from 'next/link'
import SupportLink from '@/resources/components/SupportLink'
import GuidePage from '@/resources/layout/GuideChrome'
import { site } from '@/resources/data/site'

export const metadata = { title: 'About Norwich Parking', description: 'Who runs Norwich Parking, where our information comes from and how we check and correct the guide.' }

export default function About() {
  return <GuidePage title="About Norwich Parking" intro="An independent guide to finding somewhere to park in Norwich.">
    <h2>Who runs the guide</h2><aside className="about-creator" aria-label="About the creator"><img src="https://media.licdn.com/dms/image/v2/D4E03AQHxJ-5DyxtUQg/profile-displayphoto-crop_800_800/B4EZuj.HXeLcAQ-/0/1767982528678?e=1799884800&v=beta&t=swNPUr5v3dC5buHGvprAHdBFgJZKOl-Nsx0hK3MOP3I" alt="Owen Rhodes, creator of Norwich Parking" width="112" height="112" referrerPolicy="no-referrer"/><p>Norwich Parking was created by <a href="https://www.linkedin.com/in/owen-rhodes">Owen Rhodes</a>.</p></aside><p>Norwich Parking is {site.operator ? <>maintained by {site.operator}</> : 'an independently maintained website'}. It brings together council and shopping centre parking information so you can compare options before travelling. We do not operate car parks, sell parking tickets or issue permits.</p>
    <p>The site used to show how many parking spaces were available. Sadly, the council shut down the data feed that made this possible, so we can no longer show live space counts. The guide now helps you compare parking prices, opening hours, payment options and access restrictions instead.</p>
    <h2>Where the information comes from</h2><p>We use published information from Norwich City Council, individual parking operators and Parking Operations. Each car park links to its source, and the comparison includes a date showing when its information was checked. These are independent listings, not endorsements by the organisations named.</p>
    <h2>How the guide is maintained</h2><p>Car park information is entered and checked against the linked sources manually. The guide does not automatically receive tariff or opening-hour changes. A checked date records a review of the source; it does not mean a member of the team has visited the car park or verified its entrance in person.</p>
    <p>We compare standard published prices. Special offers, concessions, evening boundaries and vehicle restrictions can change the amount you pay. The operator’s current information and signs at the car park take precedence.</p>
    <h2>Location and coverage</h2><p>The nearest-car-park tool uses your browser location only if you request it. Distances are measured in a straight line to available council map pins, rather than along a driving route. Listings without checked coordinates are excluded. The guide covers a selection of Norwich parking, not every available space or operator.</p>
    <h2>Corrections</h2><p>If a price, restriction or link is wrong, <a href={`${site.issuesUrl}/new`}>report a correction on GitHub</a> with the car park name and a current source. Reports are checked against operator information before a listing is changed. GitHub issues are public, so do not include personal documents or details about other drivers. See the <Link href="/contact">contact page</Link> for reporting guidance.</p>
    <SupportLink panel/>
  </GuidePage>
}
