import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  isLang,
  LANG_STORAGE_KEY,
  LangContext,
  translate,
  type Lang,
  type Text,
} from './lang'

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    /* localStorage bisa diblokir (private mode) — abaikan, pakai default. */
  }
  return 'id'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      /* Tidak fatal — pilihan bahasa hanya tidak persisten. */
    }
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, t: (v: Text) => translate(v, lang) }),
    [lang, setLang],
  )

  return <LangContext value={value}>{children}</LangContext>
}
