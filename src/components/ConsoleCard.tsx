import type { Console } from '../data/consoles'
import { formatSales, yearsSince } from '../utils'

interface ConsoleCardProps {
  console: Console
}

function ConsoleCard({ console }: ConsoleCardProps) {
  return (
    <div className="console-card">
      <div className="console-img">
        <img src={console.image} alt={console.name} />
      </div>
      <h3>{console.name}</h3>
      <p className="console-meta">
        {console.releaseYear} · Gen {console.generation} · {yearsSince(console.releaseYear)} years ago
      </p>
      <p>{console.highlight}</p>
      <p className="console-sales">{formatSales(console.unitsSoldMillions)}</p>
    </div>
  )
}

export default ConsoleCard
