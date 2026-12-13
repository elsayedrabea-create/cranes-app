import { useLang } from '../i18n.jsx'

export default function More() {
  const { t, lang, setLang } = useLang()
  return (
    <>
      <div className="card">
        <h3>{t('language')}</h3>
        <div className="chips">
          <button className={lang === 'ar' ? 'chip on' : 'chip'} onClick={() => setLang('ar')}>العربية</button>
          <button className={lang === 'en' ? 'chip on' : 'chip'} onClick={() => setLang('en')}>English</button>
        </div>
      </div>
      <div className="card">
        <h3>{t('install')}</h3>
        <p>{t('installAndroid')}</p>
        <p>{t('installIos')}</p>
      </div>
      <div className="card muted">{t('version')} 0.1.0</div>
    </>
  )
}
