import { useCallback } from 'react'

const PULL_X = 0.22
const PULL_Y = 0.28

/**
 * Efek tombol "magnetik": elemen bergeser sedikit mengikuti kursor lalu kembali
 * ke posisi semula saat kursor keluar.
 *
 * Mengembalikan props yang tinggal disebar ke elemen apa pun:
 *   <a {...useMagnetic()}>…</a>
 *
 * Perangkat sentuh dan pengguna dengan `prefers-reduced-motion` tidak terkena
 * efek ini — transform-nya dilewati, jadi tidak ada gerakan tak terduga.
 */
export function useMagnetic() {
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transition = 'transform .15s ease-out'
    el.style.transform = `translate(${x * PULL_X}px, ${y * PULL_Y}px)`
  }, [])

  const onMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)'
    el.style.transform = 'translate(0,0)'
  }, [])

  return { onMouseMove, onMouseLeave }
}
