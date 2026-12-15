import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { getCrane } from '../data/cranes.js'
import { PARTS, geometry, partHealth, overallHealth } from '../data/twin.js'
import Crane3D from './Crane3D.jsx'
import StatusBadge from './StatusBadge.jsx'

const HEALTH_KEY = { ok: 'healthOk', warn: 'healthWarn', bad: 'healthBad' }

// 3D digital twin of one crane: #/crane/<code>/3d
export default function Twin() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const crane = getCrane(id)
  const geo = useMemo(() => crane && geometry(crane), [crane])
  const health = useMemo(() => crane && partHealth(id), [crane, id])
  const [selected, setSelected] = useState(null)
  const onSelect = useCallback((p) => setSelected(p), [])
  useEffect(() => { setSelected(null); scrollTo(0, 0) }, [id])
  if (!crane) return <div className="card">{t('notFound')} <Link to="/cranes">{t('back')}</Link></div>

  const overall = overallHealth(health)
  const sel = selected && health[selected]
  return (
    <>
      <div className="row twin-head">
        <Link to={`/crane/${id}`} className="muted">‹ {t('back')}</Link>
        <StatusBadge status={crane.status} />
      </div>
      <div className="row">
        <div>
          <div className="code big">{crane.id}</div>
          <div className="muted">{crane.name[lang]}</div>
        </div>
        <span className={`hbadge ${overall}`}>{t(HEALTH_KEY[overall])}</span>
      </div>

      <div className="twin-wrap">
        <Crane3D geo={geo} health={health} selected={selected} onSelect={onSelect} />
        <div className="twin-hint">{t('twinHint')}</div>
      </div>

      {sel && (
        <div className={`card part-card ${sel.health}`}>
          <div className="row">
            <h3>{t('part_' + selected)}</h3>
            <span className={`hbadge ${sel.health}`}>{t(HEALTH_KEY[sel.health])}</span>
          </div>
          <div>{sel.reading[lang]}</div>
        </div>
      )}

      <h2>{t('parts')}</h2>
      <div className="list">
        {PARTS.map((p) => (
          <button key={p} className={`card part-row ${selected === p ? 'on' : ''}`} onClick={() => setSelected(selected === p ? null : p)}>
            <span className={`dot ${health[p].health}`} />
            <span className="part-name">{t('part_' + p)}</span>
            <span className="muted part-read">{health[p].reading[lang]}</span>
          </button>
        ))}
      </div>
      <p className="muted note">
        {t('twinDummy')} {t('span')}: {geo.span} m ({t('tbc')}).
      </p>
    </>
  )
}
