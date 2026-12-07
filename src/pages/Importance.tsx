import { useState } from 'react'
import ConsoleCard from '../components/ConsoleCard'
import { consoles } from '../data/consoles'
import { filterConsolesByGeneration } from '../utils'

type GenFilter = number | 'all'

function Importance() {
  const [filter, setFilter] = useState<GenFilter>('all')
  const visible = filterConsolesByGeneration(consoles, filter)

  const options: { label: string; value: GenFilter }[] = [
    { label: 'All', value: 'all' },
    ...consoles.map((c) => ({ label: `PS${c.generation - 4}`, value: c.generation })),
  ]

  return (
    <section className="content-section">
      <h1 className="page-title">Why It Matters</h1>
      <p className="page-subtitle">From one gray box to five generations of consoles</p>

      <div className="importance-text">
        <p>
          Before the PlayStation, most consoles used cartridges that were expensive to make and
          small in size. By switching to CDs, Sony made games cheaper to produce and much larger,
          which brought in more developers and helped 3D gaming go mainstream. The PlayStation
          also helped turn video games from a kids' hobby into entertainment for adults.
        </p>
      </div>

      <div className="filter-bar">
        {options.map((o) => (
          <button
            key={o.label}
            className={`ps-btn ${filter === o.value ? 'active' : ''}`}
            onClick={() => setFilter(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="console-grid">
        {visible.map((c) => (
          <ConsoleCard key={c.name} console={c} />
        ))}
      </div>
    </section>
  )
}

export default Importance
