import { useTranslation } from '../i18n/I18nContext'
import { config } from '../data/config'
import { Section } from './Section'
import styles from './DressCode.module.css'

export function DressCode() {
  const { t } = useTranslation()
  const labels = t('dress.swatchLabels')

  return (
    <Section id="dress-code" kicker={t('dress.kicker')} title={t('dress.title')} narrow>
      <p className={styles.text}>{t('dress.text')}</p>
      <div className={styles.swatches}>
        {Object.entries(config.palette).map(([key, hex]) => (
          <div key={key} className={styles.swatch}>
            <span className={styles.circle} style={{ backgroundColor: hex }} />
            <span className={styles.label}>{labels[key]}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
