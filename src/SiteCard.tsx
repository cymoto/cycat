import { hostOf, type Site } from './sites'

/** One clickable card that links to a site. */
export function SiteCard({ site }: { site: Site }) {
  return (
    <a className="card" href={site.url}>
      <span className="card-name">{site.name}</span>
      <span className="card-host">{hostOf(site.url)}</span>
      <span className="card-desc">{site.description}</span>
    </a>
  )
}
