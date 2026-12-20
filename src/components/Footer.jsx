import { useTranslation } from '../i18n/I18nContext'
import styles from './Footer.module.css'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className={styles.footer}>
      <span className={styles.monogram}>A &amp; M</span>
      <span className={styles.names}>{t('footer.names')}</span>
      <span className={styles.meta}>
        {t('footer.date')} · {t('footer.city')}
      </span>
    </footer>
  )
}
