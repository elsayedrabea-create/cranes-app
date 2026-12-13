import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { CRANES, PLANTS } from '../data/cranes.js'
import StatusBadge from './StatusBadge.jsx'

export default function Home() {
  const { t, lang } = useLang()
  const count = (s) => CRANES.filter((c) => c.status === s).length
  const notWorking = CRANES.filter((c) => c.status !== 'in_service')
  return (
    <>
      <div className="kpis">
        <div className="kpi"><b>{CRANES.length}</b><span>{t('total')}</span></div>
        <div className="kpi ok"><b>{count('in_service')}</b><span>{t('inService')}</span></div>
        <div className="kpi bad"><b>{count('down')}</b><span>{t('down')}</span></div>
        <div className="kpi warn"><b>{count('under_repair')}</b><span>{t('underRepair')}</span></div>
      </div>
      <h2>{t('down')} / {t('underRepair')}</h2>
      <div className="list">
        {notWorking.map((c) => (
          <Link key={c.id} to={`/crane/${c.id}`} className="card row">
            <div>
              <div className="code">{c.id}</div>
              <div className="muted">{c.name[lang]} · {PLANTS[c.plant][lang]}</div>
            </div>
            <StatusBadge status={c.status} />
          </Link>
        ))}
      </div>
    </>
  )
}
