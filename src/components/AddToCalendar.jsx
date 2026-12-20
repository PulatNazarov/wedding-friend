import { useTranslation } from '../i18n/I18nContext'
import { config } from '../data/config'
import { googleCalendarUrl, downloadIcs } from '../lib/calendar'
import { Section } from './Section'
import styles from './AddToCalendar.module.css'

export function AddToCalendar() {
  const { t } = useTranslation()

  return (
    <Section id="add-to-calendar" kicker={t('calendar.title')} narrow>
      <div className={styles.actions}>
        <a
          className={styles.button}
          href={googleCalendarUrl(config.event)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('calendar.google')}
        </a>
        <button type="button" className={styles.button} onClick={() => downloadIcs(config.event)}>
          {t('calendar.ics')}
        </button>
      </div>
    </Section>
  )
}
