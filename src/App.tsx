import { SiteCard } from './SiteCard'
import { sites } from './sites'

/** The whole page: a title and a grid of site cards. */
export function App() {
  return (
    <main className="page">
      <header className="header">
        <h1>cycat.dev</h1>
        <p>My sites, all in one place.</p>
      </header>
      <nav className="grid" aria-label="Sites">
        {sites.map((site) => (
          <SiteCard key={site.url} site={site} />
        ))}
      </nav>
    </main>
  )
}
