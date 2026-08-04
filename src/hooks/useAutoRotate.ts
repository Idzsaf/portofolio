import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Indeks aktif yang maju otomatis setiap `intervalMs`, dengan jeda saat kursor
 * berada di atas elemen.
 *
 * Rotasi berhenti total kalau pengguna meminta `prefers-reduced-motion` —
 * kontrol manual (klik/hover item) tetap berfungsi.
 *
 * Mengembalikan `hoverProps` yang tinggal disebar ke container:
 *   <div {...hoverProps}>…</div>
 */
export function useAutoRotate(length: number, intervalMs: number) {
  const [index, setIndex] = useState(0)
  const paused = useRef(false)

  useEffect(() => {
    if (length <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = window.setInterval(() => {
      if (paused.current) return
      setIndex((i) => (i + 1) % length)
    }, intervalMs)

    return () => clearInterval(id)
  }, [length, intervalMs])

  // Kalau daftar menyusut (mis. data berganti), jaga indeks tetap valid.
  useEffect(() => {
    setIndex((i) => (i < length ? i : 0))
  }, [length])

  const pause = useCallback(() => {
    paused.current = true
  }, [])
  const resume = useCallback(() => {
    paused.current = false
  }, [])

  return {
    index,
    setIndex,
    hoverProps: {
      onMouseEnter: pause,
      onMouseLeave: resume,
      onFocusCapture: pause,
      onBlurCapture: resume,
    },
  }
}
