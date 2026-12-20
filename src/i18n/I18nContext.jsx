import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations'

const STORAGE_KEY = 'wi2_lang'
const DEFAULT_LANG = 'ru'

const I18nContext = createContext(null)

function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && translations[stored] ? stored : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj)
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG)

  useEffect(() => {
    setLangState(readStoredLang())
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function setLang(next) {
    if (!translations[next]) return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore (private mode / storage disabled)
    }
  }

  function t(path) {
    const value = getByPath(translations[lang], path)
    return value === undefined ? path : value
  }

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useTranslation must be used within I18nProvider')
  return ctx
}
