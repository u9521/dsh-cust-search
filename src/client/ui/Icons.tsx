import type { SVGProps } from 'react'

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height' | 'strokeWidth'
> {
  size?: number
  strokeWidth?: number
}

function baseSvgProps(
  size: number,
  strokeWidth: number,
  extra?: SVGProps<SVGSVGElement>,
): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...extra,
  }
}

export function IconRefresh({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M14 3.5V6.5H11M2 12.5V9.5H5"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M13.5 9.8C13.063 11.498 11.969 12.952 10.459 13.841C8.95 14.73 7.147 14.982 5.449 14.545C3.751 14.108 2.297 13.014 1.408 11.504C1.229 11.2 1.077 10.88 0.955 10.55M2.5 6.2C2.937 4.502 4.031 3.048 5.541 2.159C7.05 1.27 8.853 1.018 10.551 1.455C12.249 1.892 13.703 2.986 14.592 4.496C14.771 4.8 14.923 5.12 15.045 5.45"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconSearch({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle
        vectorEffect="non-scaling-stroke"
        cx="7"
        cy="7"
        r="4.5"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M10.3 10.3L13.5 13.5"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconClose({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconCheckCircle({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle
        vectorEffect="non-scaling-stroke"
        cx="8"
        cy="8"
        r="6.2"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M5.2 8.2L7.2 10.2L11 6.2"
        stroke="currentColor"
        strokeWidth={1.8}
      />
    </svg>
  )
}

export function IconInfo({ size = 16, strokeWidth = 1.3, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle
        vectorEffect="non-scaling-stroke"
        cx="8"
        cy="8"
        r="6.2"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 7.5V11"
        stroke="currentColor"
      />
      <circle cx="8" cy="5.1" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconWarning({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle
        vectorEffect="non-scaling-stroke"
        cx="8"
        cy="8"
        r="6.2"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 4.8V8.4"
        stroke="currentColor"
      />
      <circle cx="8" cy="11" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconWarningTriangle({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 2.2L14 13.2H2L8 2.2Z"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 6.4V9.4"
        stroke="currentColor"
      />
      <circle cx="8" cy="11.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconTrash({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.5 4.2H13.5"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M6 4.2V2.7C6 2.3 6.3 2 6.7 2H9.3C9.7 2 10 2.3 10 2.7V4.2"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M4.2 4.2L4.8 13.1C4.85 13.65 5.3 14.1 5.85 14.1H10.15C10.7 14.1 11.15 13.65 11.2 13.1L11.8 4.2"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconUndo({ size = 16, strokeWidth = 1.3, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M5.5 3L2 6.5L5.5 10"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M2 6.5H9.5C12 6.5 14 8.5 14 11C14 12.6 13.1 13.9 11.8 14.6"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconChevronDown({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M4 6L8 10L12 6"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconChevronUp({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M4 10L8 6L12 10"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconArrowUp({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 13V3.5M4 7.2L8 3.2L12 7.2"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconArrowDown({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 3V12.5M4 8.8L8 12.8L12 8.8"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconGripVertical({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle cx="5.8" cy="4" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.2" cy="4" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.2" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.2" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconExternalLink({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M6.5 3.5H3.5C2.95 3.5 2.5 3.95 2.5 4.5V12.5C2.5 13.05 2.95 13.5 3.5 13.5H11.5C12.05 13.5 12.5 13.05 12.5 12.5V9.5"
        stroke="currentColor"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M9.5 2.5H13.5V6.5M13.3 2.7L7.5 8.5"
        stroke="currentColor"
      />
    </svg>
  )
}

export function IconSliders({
  size = 16,
  strokeWidth = 1.3,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.5 4.5H5.5M8.5 4.5H13.5M2.5 8H9.5M12.5 8H13.5M2.5 11.5H4.5M7.5 11.5H13.5"
        stroke="currentColor"
      />
      <circle
        vectorEffect="non-scaling-stroke"
        cx="7"
        cy="4.5"
        r="1.5"
        stroke="currentColor"
      />
      <circle
        vectorEffect="non-scaling-stroke"
        cx="11"
        cy="8"
        r="1.5"
        stroke="currentColor"
      />
      <circle
        vectorEffect="non-scaling-stroke"
        cx="6"
        cy="11.5"
        r="1.5"
        stroke="currentColor"
      />
    </svg>
  )
}
