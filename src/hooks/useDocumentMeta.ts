import { useEffect } from 'react'

/**
 * Menyetel `<title>` dan meta description per halaman.
 *
 * Aplikasi ini di-render sepenuhnya di klien, jadi crawler yang tidak
 * menjalankan JavaScript hanya melihat metadata dari `index.html`. Ini cukup
 * untuk tab browser dan crawler modern; kalau SEO per studi kasus jadi
 * prioritas, pre-render statis adalah langkah berikutnya.
 */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = tag?.content
    if (tag && description) tag.content = description

    return () => {
      document.title = previousTitle
      if (tag && previousDescription !== undefined) tag.content = previousDescription
    }
  }, [title, description])
}
