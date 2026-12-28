import Link from 'next/link'
import { site } from '@/resources/data/site'
import SupportLink from '@/resources/components/SupportLink'

export function GuideHeader() {
  return <div className="guide-header-shell"><header className="guide-header guide-width"><Link href="/" className="guide-brand"><span aria-hidden="true">P</span>Norwich Parking</Link><nav aria-label="Main navigation"><Link href="/#car-parks">Car parks & prices</Link><Link href="/parking-advice">Parking advice</Link><Link href="/blue-badge">Blue Badge</Link><Link href="/permits">Permits</Link><Link href="/matchday-parking">Matchday parking</Link><SupportLink menu/></nav></header></div>
}

export function GuideFooter() {
  return <footer className="guide-footer guide-width"><div><Link href="/" className="footer-name">Norwich Parking</Link><p>An independent guide. Not affiliated with Norwich City Council or any parking operator.</p></div><nav aria-label="About this website"><SupportLink/><Link href="/about">About</Link><Link href="/contact">Contact</Link><a href={site.issuesUrl}>Report an issue</a><Link href="/privacy">Privacy & cookies</Link></nav></footer>
}

export default function GuidePage({ title, intro, children }) {
  return <div className="parking-guide"><a className="skip-link" href="#main-content">Skip to content</a><GuideHeader/><main id="main-content" className="guide-width information-page"><Link href="/" className="back-to-guide">Back to the parking guide</Link><h1>{title}</h1>{intro && <p className="information-intro">{intro}</p>}<div className="information-content">{children}</div></main><GuideFooter/></div>
}
