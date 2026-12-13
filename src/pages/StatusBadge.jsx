import { useLang } from '../i18n.jsx'

const KEYS = { in_service: 'inService', down: 'down', under_repair: 'underRepair', out_of_service: 'outOfService' }

export default function StatusBadge({ status }) {
  const { t } = useLang()
  return <span className={`badge ${status}`}>{t(KEYS[status])}</span>
}
