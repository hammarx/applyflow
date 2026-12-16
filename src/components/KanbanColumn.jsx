import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AppCard } from './AppCard.jsx'

export function KanbanColumn({ status, apps, onAdd, onSelect, onDragStart, onDrop }) {
  const [over, setOver] = useState(false)
  return (
    <div
      className={`column ${over ? 'is-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) }}
      onDrop={(e) => { e.preventDefault(); setOver(false); onDrop(status.id) }}
    >
      <div className="column-header">
        <span className="column-dot" style={{ background: status.dot }} />
        <span className="column-name">{status.label}</span>
        <span className="column-count">{apps.length}</span>
        <button className="column-add" onClick={() => onAdd(status.id)} aria-label={`Add to ${status.label}`}>
          <Plus size={15} />
        </button>
      </div>
      <div className="column-body">
        {apps.map((app) => (
          <div key={app.id} draggable onDragStart={() => onDragStart(app.id)} className="drag-wrap">
            <AppCard app={app} onClick={() => onSelect(app)} />
          </div>
        ))}
        {apps.length === 0 && (
          <div className="column-empty">Drop a card here</div>
        )}
      </div>
    </div>
  )
}
