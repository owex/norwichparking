import "./globals.css";
import GoogleAnalytics from '../resources/components/GoogleAnalytics'


export const metadata = {
  metadataBase: new URL('https://norwichparking.co.uk'),
  title: 'Norwich Parking',
  description:
    'An independent guide to Norwich car parks, prices and practical parking information.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
          <GoogleAnalytics ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
        ) : null}
        {children}
      </body>
    </html>
  )
}
