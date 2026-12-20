import { useTranslation } from '../i18n/I18nContext'
import { config } from '../data/config'
import { Section } from './Section'
import styles from './Gift.module.css'

export function Gift() {
  const { t } = useTranslation()

  return (
    <Section id="gift" kicker={t('gift.kicker')} title={t('gift.title')} narrow>
      <p className={styles.text}>{t('gift.text')}</p>
      {config.gift.account && <p className={styles.account}>{config.gift.account}</p>}
    </Section>
  )
}
