import { useTranslation } from '../i18n/I18nContext'
import { Section } from './Section'
import styles from './Schedule.module.css'

export function Schedule() {
  const { t } = useTranslation()
  const items = t('schedule.items')

  return (
    <Section id="schedule" kicker={t('schedule.kicker')} title={t('schedule.title')} narrow>
      <ol className={styles.list}>
        {items.map((item, index) => (
          <li key={index} className={styles.row}>
            <span className={styles.time}>{item.time}</span>
            <div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
