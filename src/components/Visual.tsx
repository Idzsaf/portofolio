import { useState } from 'react'

type VisualProps = {
  /** Gambar asli. Kalau kosong, kotak placeholder bertuliskan `label` yang tampil. */
  src?: string
  label: string
  alt?: string
  fit?: 'cover' | 'contain'
  /** Latar di belakang gambar — berguna untuk mockup ber-fit `contain`. */
  background?: string
  className?: string
  aspect?: string
}

/**
 * Slot visual studi kasus. Menggantikan komponen `image-slot` di blueprint:
 * versi blueprint mendukung drag-and-drop upload lokal yang tidak relevan untuk
 * situs produksi, jadi di sini hanya menampilkan gambar bila tersedia dan
 * placeholder berlabel bila belum.
 */
export function Visual({
  src,
  label,
  alt,
  fit = 'cover',
  background,
  className = '',
  aspect = 'aspect-[16/8]',
}: VisualProps) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[18px] border border-black/8 ${aspect} ${className}`}
      style={{ background: background ?? 'var(--color-placeholder)' }}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? label}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <span className="font-display text-sm font-medium tracking-[.06em] text-muted-soft uppercase">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
