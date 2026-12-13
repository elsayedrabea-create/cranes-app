import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { CRANES, PLANTS } from '../data/cranes.js'
import StatusBadge from './StatusBadge.jsx'

export default function Cranes() {
  const { t, lang } = useLang()
  const [q, setQ] = useState('')
  const [plant, setPlant] = useState('all')
  const term = q.trim().toLowerCase()
  const list = CRANES.filter((c) =>
    (plant === 'all' || c.plant === plant) &&
    (!term || c.id.toLowerCase().includes(term) || c.name.en.toLowerCase().includes(term) || c.name.ar.includes(q.trim())))
  return (
    <>
      <input className="search" placeholder={t('search')} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips">
        <button className={plant === 'all' ? 'chip on' : 'chip'} onClick={() => setPlant('all')}>{t('all')}</button>
        {Object.keys(PLANTS).map((p) => (
          <button key={p} className={plant === p ? 'chip on' : 'chip'} onClick={() => setPlant(p)}>{PLANTS[p][lang]}</button>
        ))}
      </div>
      <div className="list">
        {list.map((c) => (
          <Link key={c.id} to={`/crane/${c.id}`} className="card row">
            <div>
              <div className="code">{c.id}</div>
              <div className="muted">{c.name[lang]} · {c.capacity.main}{c.capacity.aux ? `/${c.capacity.aux}` : ''} {t('ton')}</div>
            </div>
            <StatusBadge status={c.status} />
          </Link>
        ))}
      </div>
    </>
  )
}
