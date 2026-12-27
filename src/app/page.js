import Link from 'next/link'
import { GuideHeader, GuideFooter } from '@/resources/layout/GuideChrome'
import ParkingGuide from '@/resources/blocks/ParkingGuide'
import { ParkingSearchProvider } from '@/resources/blocks/ParkingSearchContext'
import HeroSearch from '@/resources/blocks/HeroSearch'
import { carParks } from '@/resources/data/carParks'

export const metadata = {
  title: 'Norwich Parking Guide | Car Parks, Prices & Practical Advice',
  description: 'Compare Norwich council car park prices, opening hours, height limits and Blue Badge parking. A practical independent guide to parking in Norwich.',
  alternates: { canonical: '/' },
}

export default function Home({ searchParams }) {
  const sharedPark = carParks.find(park => park.id === searchParams?.park)
  const initialQuery = sharedPark ? '' : typeof searchParams?.q === 'string' ? searchParams.q.trim() : ''
  return <ParkingSearchProvider key={initialQuery} initialQuery={initialQuery}><div className="parking-guide">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <GuideHeader/>
    <main id="main-content">
      <section className="guide-hero"><div className="guide-width"><div className="guide-hero-copy"><h1>Parking in Norwich</h1><p>Find a car park, compare prices and check what you need to know before you drive into the city.</p><HeroSearch/></div><img src="/images/norwich-skyline.svg" width="1440" height="500" alt="Norwich Cathedral and castle above the city rooftops"/></div></section>
      <div className="guide-jump"><nav className="guide-width" aria-label="On this page"><span>In this guide</span><a href="#car-parks">City centre car parks</a><Link href="/parking-advice#evening-parking">Evening parking</Link><Link href="/blue-badge">Accessible parking</Link><Link href="/parking-advice#before-you-travel">Before you travel</Link><Link href="/permits">Permits & season tickets</Link></nav></div>
      <ParkingGuide initialParkId={sharedPark?.id || null}/>
      <section className="guide-width matchday-promo"><div><h2>Heading to Carrow Road?</h2><p>Matchday car parks, addresses and restrictions for Norwich City home games.</p></div><Link href="/matchday-parking">Matchday parking guide <span aria-hidden="true">↗</span></Link></section>
      <section className="guide-width home-guide-links" aria-labelledby="parking-guides-heading"><h2 id="parking-guides-heading">Parking guides</h2><div>
        <article id="blue-badge"><span id="on-street-blue-badge"/><h3><Link href="/blue-badge">Blue Badge parking</Link></h3><p>Car park concessions, payment guidance and 18 on-street locations.</p></article>
        <article id="permits"><h3><Link href="/permits">Permits & season tickets</Link></h3><p>Check eligibility and find resident, visitor and business permit services.</p></article>
        <article id="parking-advice"><span id="evening-parking"/><span id="before-you-travel"/><h3><Link href="/parking-advice">Parking advice</Link></h3><p>Compare costs, understand evening rates and plan before you travel.</p></article>
      </div></section>
    </main>
    <GuideFooter/>
  </div></ParkingSearchProvider>
}
