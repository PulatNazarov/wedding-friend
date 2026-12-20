import { useTranslation } from '../i18n/I18nContext'
import { Section } from './Section'
import styles from './LoveStory.module.css'

export function LoveStory() {
  const { t } = useTranslation()
  const items = t('story.items')

  return (
    <Section id="story" kicker={t('story.kicker')} title={t('story.title')} narrow>
      <ol className={styles.timeline}>
        {items.map((item, index) => (
          <li key={index} className={styles.item}>
            <span className={styles.date}>{item.date}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
