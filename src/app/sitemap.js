export default function sitemap() {
  return ['/', '/blue-badge', '/permits', '/parking-advice', '/matchday-parking', '/about', '/contact', '/privacy'].map(path => ({ url: `https://norwichparking.co.uk${path === '/' ? '' : path}` }))
}
