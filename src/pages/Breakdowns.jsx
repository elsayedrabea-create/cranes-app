import { useLang } from '../i18n.jsx'

export default function Breakdowns() {
  const { t } = useLang()
  return <div className="card muted">{t('breakdownsSoon')}</div>
}
