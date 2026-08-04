import { useLayoutEffect } from 'react'

const REVEAL_SELECTOR = '[data-reveal]'
const HIDDEN = 'hidden'
const SHOWN = 'shown'

/**
 * Memunculkan elemen ber-atribut `data-reveal` saat masuk viewport.
 *
 * Elemen yang sudah terlihat saat mount langsung ditampilkan agar konten paruh
 * atas tidak berkedip. Ada juga timer pengaman: kalau IntersectionObserver tidak
 * pernah menyala (misalnya elemen di dalam container yang tidak scroll), semua
 * elemen tetap dimunculkan setelah 1.4 detik.
 *
 * `deps` dipakai untuk memindai ulang setelah konten berganti — misalnya saat
 * bahasa diubah dan React me-render ulang seluruh pohon.
 *
 * Sengaja `useLayoutEffect`: kalau elemen baru disembunyikan setelah paint
 * pertama, kontennya sempat berkedip muncul lalu hilang.
 */
export function useReveal(deps: unknown[] = []) {
  useLayoutEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
    const show = (el: HTMLElement) => {
      el.dataset.reveal = SHOWN
    }

    const pending: HTMLElement[] = []
    for (const el of els) {
      if (el.dataset.reveal === SHOWN) continue
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        show(el)
      } else {
        el.dataset.reveal = HIDDEN
        pending.push(el)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target as HTMLElement)
          io.unobserve(entry.target)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    for (const el of pending) io.observe(el)

    const safety = window.setTimeout(() => els.forEach(show), 1400)

    return () => {
      io.disconnect()
      clearTimeout(safety)
    }
    // `deps` sengaja diteruskan apa adanya — pemanggil yang menentukan kapan
    // pemindaian ulang perlu dilakukan, jadi linter tidak bisa memverifikasinya.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
