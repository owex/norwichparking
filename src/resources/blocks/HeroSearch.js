'use client'

import { useParkingSearch } from './ParkingSearchContext'

export default function HeroSearch() {
  const { query } = useParkingSearch()
  return <form className="hero-search" role="search" aria-label="Search car parks" action="/#car-parks" method="get">
    <label htmlFor="hero-car-park-search">Search by car park or postcode</label>
    <div><input id="hero-car-park-search" name="q" type="search" placeholder="e.g. St Andrews or NR1" defaultValue={query}/><button className="guide-button" type="submit">Search</button></div>
  </form>
}
