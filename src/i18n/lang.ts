import { createContext, use } from 'react'

export type Lang = 'id' | 'en'

/**
 * Nilai yang punya dua bahasa. Setara dengan helper `L(id, en)` di blueprint,
 * tapi datanya disimpan sebagai objek supaya bisa dibaca tanpa memilih bahasa
 * terlebih dahulu — bahasa baru dipilih saat render.
 */
export type Loc = { id: string; en: string }

/** Teks yang bisa berupa satu bahasa saja (nama produk, angka) atau bilingual. */
export type Text = Loc | string

export const L = (id: string, en: string): Loc => ({ id, en })

export function translate(value: Text, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang]
}

export type Translator = (value: Text) => string

export type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Menerjemahkan sebuah `Text` ke bahasa aktif. */
  t: Translator
}

export const LangContext = createContext<LangContextValue | null>(null)

export function useLang(): LangContextValue {
  const ctx = use(LangContext)
  if (!ctx) throw new Error('useLang harus dipakai di dalam <LangProvider>')
  return ctx
}

export const LANG_STORAGE_KEY = 'portfolio-lang'

export function isLang(value: unknown): value is Lang {
  return value === 'id' || value === 'en'
}
