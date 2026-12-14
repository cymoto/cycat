import { SiteCard } from './SiteCard'
import { sites } from './sites'

/** The whole page: a title and a grid of site cards. */
export function App() {
  return (
    <main className="page">
      <header className="header">
        <img
          className="hero-cat"
          src="/moto-cat.svg"
          alt="Black cat sitting on a motorcycle"
          width={600}
          height={300}
        />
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
