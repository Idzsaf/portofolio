import type { SVGProps } from 'react'
import { iconPaths, type IconName } from './icon-paths'

export type { IconName }

type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: IconName
  size?: number
}

/** Ikon garis 24×24 yang mewarisi `currentColor` dari induknya. */
export function Icon({ name, size = 19, strokeWidth = 1.9, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {iconPaths[name]}
    </svg>
  )
}

/** Ikon kutipan memakai fill, bukan stroke — dipisah agar tidak mengotori peta. */
export function QuoteMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
      fill="rgba(138,90,46,.13)"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 7H5a2 2 0 00-2 2v4a2 2 0 002 2h2v2a2 2 0 01-2 2H4v2h1a4 4 0 004-4V9a2 2 0 00-2-2h2zm10 0h-4a2 2 0 00-2 2v4a2 2 0 002 2h2v2a2 2 0 01-2 2h-1v2h1a4 4 0 004-4V9a2 2 0 00-2-2h2z" />
    </svg>
  )
}
