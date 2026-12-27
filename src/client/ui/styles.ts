import { badgeStyles } from './Badge.tsx'
import { bannerStyles } from './Banner.tsx'
import { buttonStyles } from './Button.tsx'
import { changeBarStyles } from './ChangeBar.tsx'
import { confirmDialogStyles } from './ConfirmDialog.tsx'
import { emptyStateStyles } from './EmptyState.tsx'
import { iconButtonStyles } from './IconButton.tsx'
import { modalStyles } from './Modal.tsx'
import { searchInputStyles } from './SearchInput.tsx'
import { skeletonStyles } from './Skeleton.tsx'
import { switchStyles } from './Switch.tsx'
import { tabsStyles } from './Tabs.tsx'

const baseAndDomainStyles = `
.dsh-cs-root [hidden],
.dsh-cs-modal-root [hidden] {
  display: none !important;
}

.dsh-cs-root,
.dsh-cs-root *,
.dsh-cs-root *::before,
.dsh-cs-root *::after,
.dsh-cs-modal-root,
.dsh-cs-modal-root *,
.dsh-cs-modal-root *::before,
.dsh-cs-modal-root *::after {
  box-sizing: border-box;
}

.dsh-cs-num {
  font-variant-numeric: tabular-nums;
}

.dsh-cs-mono {
  font-family: var(--ds-font-family-code);
}

.dsh-cs-root {
  container-type: inline-size;
  container-name: cust-search;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: none;
  min-width: 0;
  padding: 0;
  overflow: visible;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

/* ---------- Embedded page header summary strip ---------- */
.dsh-cs-page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

.dsh-cs-summary-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-summary-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-cs-summary-item strong {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}

.dsh-cs-summary-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-cs-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.dsh-cs-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-cs-section-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: none;
}

/* ---------- Horizontal section toolbar ---------- */
.dsh-cs-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
}

.dsh-cs-toolbar-heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 180px;
  flex: 1 1 auto;
}

.dsh-cs-section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-cs-section-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-timeout-control {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex: none;
}

.dsh-cs-timeout-inline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}

.dsh-cs-timeout-inline label {
  white-space: nowrap;
}

.dsh-cs-input.dsh-cs-timeout-input {
  width: 84px;
  flex: none;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dsh-cs-unit {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-field-error {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

/* ---------- Select control (28px height, hairline border) ---------- */
.dsh-cs-select {
  box-sizing: border-box;
  height: 28px;
  width: 100%;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}

.dsh-cs-select:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-cs-select:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ---------- Compact icon button variant (24x24) ---------- */
.dsh-cs-icon-btn.dsh-cs-icon-btn--xs {
  width: 24px;
  height: 24px;
}

/* ---------- Column-aligned compact ListShell ---------- */
.dsh-cs-list-shell {
  width: 100%;
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

.dsh-cs-list-header {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-list-header > span {
  white-space: nowrap;
}

.dsh-cs-list-header--disabled {
  grid-template-columns: minmax(0, 1fr) auto;
}

.dsh-cs-list-header--test {
  grid-template-columns: 32px minmax(0, 1fr) auto;
}

.dsh-cs-col-end {
  text-align: right;
}

.dsh-cs-list-body {
  display: flex;
  flex-direction: column;
}

.dsh-cs-list-item + .dsh-cs-list-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-list-row {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-cs-list-row--disabled {
  grid-template-columns: minmax(0, 1fr) auto;
}

.dsh-cs-list-row--test {
  grid-template-columns: 32px minmax(0, 1fr) auto;
}

@media (hover: hover) {
  .dsh-cs-list-row:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-cs-list-row--dragging-source {
  display: none;
}

.dsh-cs-order-cell {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.dsh-cs-drag-handle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: grab;
  touch-action: none;
  flex: none;
}

@media (hover: hover) {
  .dsh-cs-drag-handle:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-cs-drag-handle:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-cs-order-num {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-row-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-cs-row-title-line {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-cs-row-title-line .dsh-cs-badge {
  flex: none;
}

.dsh-cs-row-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-cs-row-title--muted {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  min-width: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-meta-key {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.dsh-cs-meta-key--active {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-meta-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-cs-meta-timeout {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-meta-timeout--custom {
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: none;
  white-space: nowrap;
}

.dsh-cs-move-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

/* ---------- Drag placeholder & floating preview ---------- */
body.dsh-cs-is-dragging {
  cursor: grabbing;
  user-select: none;
}

.dsh-cs-drop-placeholder {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 0 12px;
  border: 0.5px dashed var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-cs-drag-floating {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 990;
  pointer-events: none;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  will-change: transform;
}

/* ---------- Inline expandable drawer ---------- */
.dsh-cs-drawer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 16px 16px 74px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-cs-drawer--disabled {
  padding-left: 16px;
}

.dsh-cs-drawer--test {
  padding-left: 54px;
}

.dsh-cs-drawer-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}

.dsh-cs-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-cs-field--full {
  grid-column: 1 / -1;
}

.dsh-cs-field-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 8px;
}

.dsh-cs-field-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-key-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-key-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ---------- Test Search tab ---------- */
.dsh-cs-search-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-cs-search-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-cs-test-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.dsh-cs-test-summary {
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}

.dsh-cs-test-bulk-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dsh-cs-engine-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.dsh-cs-sources-list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dsh-cs-source-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 0;
  min-width: 0;
}

.dsh-cs-source-item + .dsh-cs-source-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-cs-source-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
}

.dsh-cs-source-title {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-state-business-primary);
  text-decoration: none;
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (hover: hover) {
  .dsh-cs-source-title:hover {
    text-decoration: underline;
  }
}

.dsh-cs-source-title:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
  border-radius: var(--dsw-radius-xs);
}

.dsh-cs-source-date {
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-cs-source-url {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-cs-source-text {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}

.dsh-cs-source-text--clamped {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-cs-source-secondary {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-left: 10px;
  border-left: 2px solid var(--dsw-alias-border-l3);
}

.dsh-cs-source-secondary-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-cs-source-toggle {
  align-self: flex-start;
  padding: 0 6px;
  height: 24px;
}

/* ---------- Container queries for narrow host column ---------- */
@container cust-search (max-width: 500px) {
  .dsh-cs-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .dsh-cs-timeout-control {
    align-items: flex-start;
  }

  .dsh-cs-drawer,
  .dsh-cs-drawer--test {
    padding-left: 16px;
  }

  .dsh-cs-field-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .dsh-cs-search-row {
    flex-direction: column;
    align-items: stretch;
  }

  .dsh-cs-search-actions {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-cs-list-row {
    transition: none;
  }
}
`

export const CSS = [
  baseAndDomainStyles,
  buttonStyles,
  iconButtonStyles,
  switchStyles,
  tabsStyles,
  badgeStyles,
  bannerStyles,
  changeBarStyles,
  emptyStateStyles,
  skeletonStyles,
  searchInputStyles,
  modalStyles,
  confirmDialogStyles,
].join('\n')

export default CSS
