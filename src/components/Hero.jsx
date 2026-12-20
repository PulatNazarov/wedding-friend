import { useTranslation } from '../i18n/I18nContext'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useTranslation()

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={`kicker ${styles.kicker}`}>{t('hero.date')}</span>
        <h1 className={styles.names}>{t('hero.names')}</h1>
        <span className={styles.time}>{t('hero.time')}</span>
      </div>
      <div className={styles.scrollCue} aria-hidden="true">
        <span>{t('hero.scroll')}</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
