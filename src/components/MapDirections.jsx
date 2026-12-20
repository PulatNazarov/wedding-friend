import { useTranslation } from '../i18n/I18nContext'
import { config } from '../data/config'
import { yandexUrl, googleUrl } from '../lib/maps'
import { Section } from './Section'
import styles from './MapDirections.module.css'

export function MapDirections() {
  const { t } = useTranslation()
  const { lat, lon, zoom } = config.coords

  function openMap(url) {
    window.open(url, '_blank', 'noopener')
  }

  return (
    <Section id="map" kicker={t('map.kicker')} title={t('map.title')} narrow>
      {/* SWAP POINT — replace with a real screenshot at public/images/map-static.png */}
      <div className={styles.mapPlaceholder} role="img" aria-label={t('map.venue')} />
      <p className={styles.venue}>{t('map.venue')}</p>
      <p className={styles.address}>{t('map.address')}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => openMap(yandexUrl(lat, lon, zoom))}>
          {t('map.yandex')}
        </button>
        <button type="button" className={styles.button} onClick={() => openMap(googleUrl(lat, lon))}>
          {t('map.google')}
        </button>
      </div>
    </Section>
  )
}
