import Link from 'next/link'
import GuidePage from '@/resources/layout/GuideChrome'
import PermitsGuide from '@/resources/blocks/PermitsGuide'
export const metadata = { title: 'Norwich Parking Permits | Residents, Visitors & Renewals', description: 'Find Norwich resident, visitor, care and business permit guidance, eligibility checks, MiPermit renewals and car park season tickets.', alternates: { canonical: '/permits' } }
export default function Permits() {
  return <GuidePage title="Parking permits in Norwich" intro="Find the right permit guidance, check your address and use the official service to apply or renew."><PermitsGuide standalone/><h2>Permits and visitor parking are different</h2><p>A permit applies to the zone, vehicle or car park covered by its conditions. It is not a general ticket for all Norwich car parks. Check the permit type and approval before parking.</p><p>Just visiting the city? <Link href="/#car-parks">Compare public car parks and prices</Link>. For problems with a permit application, contact Parking Operations rather than this independent guide.</p></GuidePage>
}
