import { useState } from 'react'
import { useTranslation } from '../i18n/I18nContext'
import { config } from '../data/config'
import { Section } from './Section'
import styles from './Rsvp.module.css'

const INITIAL_FORM = { name: '', attendance: 'yes', headcount: 1, message: '' }

export function Rsvp() {
  const { t } = useTranslation()
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle') // idle | error | success | submitting
  const [errorMsg, setErrorMsg] = useState('')

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim()) {
      setStatus('error')
      setErrorMsg(t('rsvp.required'))
      return
    }

    setStatus('submitting')

    const payload = {
      name: form.name,
      attendance: form.attendance,
      headcount: form.attendance === 'yes' ? form.headcount : 0,
      message: form.message,
    }

    if (!config.rsvp.endpoint) {
      // Placeholder mode — no network call, simulated success for local-first review.
      console.info('[RSVP placeholder] payload:', payload)
      setStatus('success')
      return
    }

    try {
      const body = new FormData()
      Object.entries(payload).forEach(([key, value]) => body.append(key, value))
      const res = await fetch(config.rsvp.endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMsg(t('rsvp.error'))
    }
  }

  if (status === 'success') {
    return (
      <Section id="rsvp" kicker={t('rsvp.kicker')} title={t('rsvp.title')} narrow>
        <p className={styles.success}>{t('rsvp.success')}</p>
      </Section>
    )
  }

  return (
    <Section id="rsvp" kicker={t('rsvp.kicker')} title={t('rsvp.title')} narrow>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span className={styles.label}>{t('rsvp.name')}</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={styles.input}
          />
        </label>

        <fieldset className={styles.fieldset}>
          <legend className={styles.label}>{t('rsvp.attendance')}</legend>
          <label className={styles.radio}>
            <input
              type="radio"
              name="attendance"
              value="yes"
              checked={form.attendance === 'yes'}
              onChange={() => update('attendance', 'yes')}
            />
            {t('rsvp.yes')}
          </label>
          <label className={styles.radio}>
            <input
              type="radio"
              name="attendance"
              value="no"
              checked={form.attendance === 'no'}
              onChange={() => update('attendance', 'no')}
            />
            {t('rsvp.no')}
          </label>
        </fieldset>

        {form.attendance === 'yes' && (
          <label className={styles.field}>
            <span className={styles.label}>{t('rsvp.headcount')}</span>
            <input
              type="number"
              min="1"
              value={form.headcount}
              onChange={(e) => update('headcount', Number(e.target.value))}
              className={styles.input}
            />
          </label>
        )}

        <label className={styles.field}>
          <span className={styles.label}>{t('rsvp.message')}</span>
          <textarea
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            className={styles.textarea}
            rows={4}
          />
        </label>

        {status === 'error' && <p className={styles.error}>{errorMsg}</p>}

        <button type="submit" className={styles.submit} disabled={status === 'submitting'}>
          {t('rsvp.submit')}
        </button>
      </form>
    </Section>
  )
}
