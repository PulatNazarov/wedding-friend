import { useTranslation } from '../i18n/I18nContext'
import styles from './LanguageSwitcher.module.css'

const LANGS = ['ru', 'en', 'uz']

export function LanguageSwitcher() {
  const { lang, setLang } = useTranslation()

  return (
    <div className={styles.switcher} role="group" aria-label="Language switcher">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={`${styles.pill} ${code === lang ? styles.active : ''}`}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
