import { Link, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { getCrane, PLANTS } from '../data/cranes.js'
import StatusBadge from './StatusBadge.jsx'

// Each crane's QR code will open this screen: <app url>/#/crane/<code>
export default function CraneDetail() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const c = getCrane(id)
  if (!c) return <div className="card">{t('notFound')} <Link to="/cranes">{t('back')}</Link></div>
  const rows = [
    [t('capacity'), `${c.capacity.main} ${t('ton')}${c.capacity.aux ? ` + ${c.capacity.aux} ${t('ton')} ${t('aux')}` : ''}`],
    [t('loadType'), c.load],
    [t('method'), c.method],
    [t('areaGroup'), `${c.areaGroup} (${t('tbc')})`],
    [t('maintTeam'), c.maintenanceTeam],
    [t('standby'), `${c.hasStandby ? t('yes') : t('no')} (${t('tbc')})`],
  ]
  return (
    <>
      <div className="card">
        <div className="row">
          <div>
            <div className="code big">{c.id}</div>
            <div className="muted">{c.name[lang]} · {PLANTS[c.plant][lang]}</div>
          </div>
          <StatusBadge status={c.status} />
        </div>
        <dl className="facts">
          {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>
      <Link to={`/crane/${c.id}/3d`} className="secondary">🧊 {t('open3d')}</Link>
      <button className="primary" disabled>{t('reportBreakdown')} – {t('comingSoon')}</button>
    </>
  )
}
