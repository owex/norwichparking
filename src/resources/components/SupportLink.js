const supportUrl = 'https://ko-fi.com/owenrhodes'

function CoffeeIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm12 1h2a3 3 0 0 1 0 6h-2M3 22h15M7 2v3m4-3v3"/></svg>
}

export default function SupportLink({ panel = false, menu = false }) {
  if (!panel) return <a className={menu ? "support-link menu-donate" : "support-link"} href={supportUrl}><CoffeeIcon/>{menu ? 'Donate' : 'Support Norwich Parking'}</a>
  return <aside className="support-panel" aria-labelledby="support-heading"><div className="support-panel-icon"><CoffeeIcon/></div><div><h2 id="support-heading">Finding the guide useful?</h2><p>If you’d like to support the time spent maintaining Norwich Parking, you can buy me a coffee. Every contribution is optional and appreciated.</p><a className="support-link support-button" href={supportUrl}>Buy me a coffee on Ko-fi<span aria-hidden="true"> ↗</span></a></div></aside>
}
