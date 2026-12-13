import * as React from 'react'

const e = React.createElement

export interface IconProps {
  /** Rendered size in CSS px. */
  size?: number | undefined
  /** Extra class name; color inherits via currentColor. */
  className?: string | undefined
  /** Inline style overrides. */
  style?: React.CSSProperties | undefined
  /** Accessibility hidden flag (defaults to true for decorative icons). */
  'aria-hidden'?: React.AriaAttributes['aria-hidden'] | undefined
}

interface PathSpec {
  d: string
  fill?: string
  stroke?: string
  vectorEffect?: 'non-scaling-stroke'
}

function createIcon(
  defaultSize: number,
  viewBox: string,
  paths: readonly PathSpec[],
): (props: IconProps) => React.ReactElement {
  return function SvgIcon({
    size = defaultSize,
    className,
    style,
    'aria-hidden': ariaHidden = true,
  }: IconProps): React.ReactElement {
    return e(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox,
        width: size,
        height: size,
        fill: 'none',
        strokeWidth: 1,
        className,
        style,
        'aria-hidden': ariaHidden,
      },
      paths.map((spec, index) => e('path', { key: index, ...spec })),
    )
  }
}

export const IconCheckOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconLoadingOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M12.596 12.596C11.687 13.5049 10.5288 14.1239 9.26798 14.3747C8.00716 14.6255 6.70028 14.4968 5.51261 14.0048C4.32494 13.5129 3.30981 12.6798 2.59557 11.611C1.88134 10.5421 1.50008 9.2855 1.5 7.99998C1.50008 6.71446 1.88134 5.45783 2.59557 4.38898C3.30981 3.32013 4.32494 2.48707 5.51261 1.99513C6.70028 1.50319 8.00716 1.37447 9.26798 1.62524C10.5288 1.87602 11.687 2.49502 12.596 3.40398',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconWarningOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M8 4.29199V9.79199',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M8 10.708V11.708',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconSearchOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M10.2991 10.3933L14.7783 14.8725',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconRightUpOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M11.7256 2.77441C12.5538 2.77469 13.2256 3.44616 13.2256 4.27441V10.1416H12.2256V4.27441C12.2256 3.99844 12.0015 3.77469 11.7256 3.77441H5.7207V2.77441H11.7256Z',
    fill: 'currentColor',
  },
  {
    d: 'M2.77441 13.2255L12.3756 3.62427',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconChevronDownOutlineRegular = createIcon(14, '1 1 14 14', [
  {
    d: 'M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconChevronUpOutlineRegular = createIcon(14, '1 1 14 14', [
  {
    d: 'M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconRefreshOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M14.5001 8C14.5 9.28552 14.1188 10.5422 13.4045 11.611C12.6903 12.6799 11.6752 13.5129 10.4875 14.0049C9.29982 14.4968 7.99295 14.6255 6.73212 14.3747C5.4713 14.124 4.31314 13.505 3.4041 12.596C2.49514 11.687 1.87614 10.5288 1.62537 9.26798C1.37459 8.00716 1.50331 6.70028 1.99525 5.51261C2.48719 4.32494 3.32025 3.30981 4.3891 2.59557C5.45795 1.88134 6.71458 1.50008 8.0001 1.5C9.9001 1.5 11.7001 2.3 13.0001 3.6L14.5001 5.1',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M14.4999 1.5V5.1H10.8999',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconTrashOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M1.28149 3.88831H14.7187',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M6.44946 6.98926V11.1238',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M9.55054 6.98926V11.1238',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])

export const IconCloseOutlineRegular = createIcon(16, '0 0 16 16', [
  {
    d: 'M2.5 2.5L13.5 13.5',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
  {
    d: 'M13.5 2.5L2.5 13.5',
    stroke: 'currentColor',
    vectorEffect: 'non-scaling-stroke',
  },
])
