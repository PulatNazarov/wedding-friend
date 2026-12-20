import { useTranslation } from '../i18n/I18nContext'
import { useCountdown } from '../hooks/useCountdown'
import { config } from '../data/config'
import { Section } from './Section'
import styles from './Countdown.module.css'

function pad2(n) {
  return String(n).padStart(2, '0')
}

export function Countdown() {
  const { t } = useTranslation()
  const targetMs = new Date(config.weddingIso).getTime()
  const { days, hours, minutes, seconds, isPast } = useCountdown(targetMs)

  const units = [
    { value: days, label: t('countdown.days'), pad: false },
    { value: hours, label: t('countdown.hours'), pad: true },
    { value: minutes, label: t('countdown.minutes'), pad: true },
    { value: seconds, label: t('countdown.seconds'), pad: true },
  ]

  return (
    <Section id="countdown" kicker={t('countdown.title')}>
      {isPast ? (
        <p className={styles.past}>{t('countdown.past')}</p>
      ) : (
        <div className={styles.grid}>
          {units.map((unit) => (
            <div key={unit.label} className={styles.unit}>
              <span className={styles.value}>{unit.pad ? pad2(unit.value) : unit.value}</span>
              <span className={styles.label}>{unit.label}</span>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}
