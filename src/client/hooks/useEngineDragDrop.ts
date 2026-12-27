import * as React from 'react'

export interface UseEngineDragDropOptions {
  enabledIds: string[]
  onReorder: (newOrder: string[]) => void
  /** Called when a drag crosses the movement threshold so open drawers collapse cleanly. */
  onDragStart?: (id: string) => void
}

export interface UseEngineDragDropReturn {
  draggedId: string | null
  dragActive: boolean
  targetIndex: number | null
  rowWidth: number
  rowHeight: number
  initialTransform: string
  containerRef: React.RefObject<HTMLDivElement | null>
  floatingRef: React.RefObject<HTMLDivElement | null>
  handlePointerDown: (ev: React.PointerEvent, id: string) => void
}

export function useEngineDragDrop({
  enabledIds,
  onReorder,
  onDragStart,
}: UseEngineDragDropOptions): UseEngineDragDropReturn {
  const [draggedId, setDraggedId] = React.useState<string | null>(null)
  const [dragActive, setDragActive] = React.useState<boolean>(false)
  const [targetIndex, setTargetIndex] = React.useState<number | null>(null)
  const [rowWidth, setRowWidth] = React.useState<number>(360)
  const [rowHeight, setRowHeight] = React.useState<number>(56)
  const [initialTransform, setInitialTransform] = React.useState<string>('')

  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const floatingRef = React.useRef<HTMLDivElement | null>(null)
  const cleanupRef = React.useRef<(() => void) | null>(null)
  const pendingRafRef = React.useRef<number | null>(null)
  const latestPointerRef = React.useRef<{ x: number; y: number }>({
    x: 0,
    y: 0,
  })

  const enabledIdsRef = React.useRef(enabledIds)
  enabledIdsRef.current = enabledIds
  const onReorderRef = React.useRef(onReorder)
  onReorderRef.current = onReorder
  const onDragStartRef = React.useRef(onDragStart)
  onDragStartRef.current = onDragStart

  const dragRef = React.useRef<{
    draggedId: string | null
    dragActive: boolean
    startX: number
    startY: number
    offsetX: number
    offsetY: number
    targetIndex: number | null
    baseIds: string[]
  }>({
    draggedId: null,
    dragActive: false,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    targetIndex: null,
    baseIds: [],
  })

  const clearDragState = React.useCallback(() => {
    dragRef.current.draggedId = null
    dragRef.current.dragActive = false
    dragRef.current.targetIndex = null
    setDraggedId(null)
    setDragActive(false)
    setTargetIndex(null)
  }, [])

  React.useEffect(() => {
    return () => {
      if (pendingRafRef.current !== null) {
        cancelAnimationFrame(pendingRafRef.current)
        pendingRafRef.current = null
      }
      if (cleanupRef.current) {
        cleanupRef.current()
        cleanupRef.current = null
      }
      document.body.classList.remove('dsh-cs-is-dragging')
    }
  }, [])

  const commitDrop = React.useCallback(() => {
    const dId = dragRef.current.draggedId
    const tIdx = dragRef.current.targetIndex
    const currentList = dragRef.current.baseIds

    clearDragState()

    if (!dId || tIdx === null || currentList.length === 0) return

    const oldIndex = currentList.indexOf(dId)
    if (oldIndex === -1) return

    const others = currentList.filter((id) => id !== dId)
    const clampedIdx = Math.max(0, Math.min(others.length, tIdx))
    others.splice(clampedIdx, 0, dId)

    const unchanged =
      others.length === currentList.length &&
      others.every((id, i) => id === currentList[i])

    if (!unchanged) {
      onReorderRef.current(others)
    }
  }, [clearDragState])

  const handlePointerDown = React.useCallback(
    (ev: React.PointerEvent, id: string) => {
      if (ev.button !== 0) return

      const rowEl = (ev.currentTarget as HTMLElement).closest(
        '[data-engine-id]',
      ) as HTMLElement | null
      if (!rowEl) return

      const rect = rowEl.getBoundingClientRect()
      const offX = ev.clientX - rect.left
      const offY = ev.clientY - rect.top
      const baseIds = [...enabledIdsRef.current]
      const initialSlot = baseIds.indexOf(id)

      setRowWidth(rect.width)
      setRowHeight(rect.height || 56)
      setInitialTransform(`translate3d(${rect.left}px, ${rect.top}px, 0)`)

      const containerEl = containerRef.current
      const initialContainerTop = containerEl
        ? containerEl.getBoundingClientRect().top
        : 0
      let scrollDelta = 0

      const otherRowMidpoints: {
        slotIndex: number
        baseCenterY: number
      }[] = []

      if (containerEl) {
        const rows = Array.from(
          containerEl.querySelectorAll('[data-engine-id]'),
        ) as HTMLElement[]
        let otherIdx = 0
        for (const el of rows) {
          const itemId = el.getAttribute('data-engine-id')
          if (!itemId || itemId === id) continue
          const r = el.getBoundingClientRect()
          otherRowMidpoints.push({
            slotIndex: otherIdx,
            baseCenterY: r.top + r.height / 2,
          })
          otherIdx++
        }
      }

      latestPointerRef.current = { x: ev.clientX, y: ev.clientY }

      dragRef.current = {
        draggedId: id,
        dragActive: false,
        startX: ev.clientX,
        startY: ev.clientY,
        offsetX: offX,
        offsetY: offY,
        targetIndex: initialSlot >= 0 ? initialSlot : 0,
        baseIds,
      }

      setDraggedId(id)
      setDragActive(false)
      setTargetIndex(initialSlot >= 0 ? initialSlot : 0)

      if (cleanupRef.current) {
        cleanupRef.current()
      }

      const calculateNextSlot = (clientY: number): number => {
        if (otherRowMidpoints.length === 0) return 0
        let nextSlot = otherRowMidpoints.length
        for (const item of otherRowMidpoints) {
          const currentCenterY = item.baseCenterY - scrollDelta
          if (clientY < currentCenterY) {
            nextSlot = item.slotIndex
            break
          }
        }
        return nextSlot
      }

      const updateFrame = () => {
        pendingRafRef.current = null
        if (!dragRef.current.dragActive) return
        const { offsetX, offsetY } = dragRef.current
        const currX = latestPointerRef.current.x - offsetX
        const currY = latestPointerRef.current.y - offsetY

        if (floatingRef.current) {
          floatingRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0)`
        }

        const nextSlot = calculateNextSlot(latestPointerRef.current.y)
        if (dragRef.current.targetIndex !== nextSlot) {
          dragRef.current.targetIndex = nextSlot
          setTargetIndex(nextSlot)
        }
      }

      const cleanupEvents = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', handlePointerUp)
        window.removeEventListener('pointercancel', handleCancel)
        window.removeEventListener('keydown', handleKeyDown)
        window.removeEventListener('scroll', handleScroll, true)
        document.body.classList.remove('dsh-cs-is-dragging')
        cleanupRef.current = null
      }

      const handleCancel = () => {
        if (pendingRafRef.current !== null) {
          cancelAnimationFrame(pendingRafRef.current)
          pendingRafRef.current = null
        }
        cleanupEvents()
        clearDragState()
      }

      const handlePointerMove = (moveEv: PointerEvent) => {
        if (!dragRef.current.draggedId) return
        latestPointerRef.current.x = moveEv.clientX
        latestPointerRef.current.y = moveEv.clientY

        if (!dragRef.current.dragActive) {
          const dist = Math.hypot(
            moveEv.clientX - dragRef.current.startX,
            moveEv.clientY - dragRef.current.startY,
          )
          if (dist > 3) {
            dragRef.current.dragActive = true
            setDragActive(true)
            document.body.classList.add('dsh-cs-is-dragging')
            onDragStartRef.current?.(dragRef.current.draggedId)
          } else {
            return
          }
        }

        if (pendingRafRef.current === null) {
          pendingRafRef.current = requestAnimationFrame(updateFrame)
        }
      }

      const handleScroll = () => {
        const cont = containerRef.current
        if (cont) {
          scrollDelta = initialContainerTop - cont.getBoundingClientRect().top
        }
        if (dragRef.current.dragActive && pendingRafRef.current === null) {
          pendingRafRef.current = requestAnimationFrame(updateFrame)
        }
      }

      const handlePointerUp = () => {
        if (pendingRafRef.current !== null) {
          cancelAnimationFrame(pendingRafRef.current)
          pendingRafRef.current = null
        }
        cleanupEvents()

        if (dragRef.current.dragActive) {
          dragRef.current.targetIndex = calculateNextSlot(
            latestPointerRef.current.y,
          )
          commitDrop()
        } else {
          clearDragState()
        }
      }

      const handleKeyDown = (keyEv: KeyboardEvent) => {
        if (keyEv.key === 'Escape') {
          handleCancel()
        }
      }

      cleanupRef.current = cleanupEvents

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
      window.addEventListener('pointercancel', handleCancel)
      window.addEventListener('keydown', handleKeyDown)
      window.addEventListener('scroll', handleScroll, {
        passive: true,
        capture: true,
      })
    },
    [clearDragState, commitDrop],
  )

  return {
    draggedId,
    dragActive,
    targetIndex,
    rowWidth,
    rowHeight,
    initialTransform,
    containerRef,
    floatingRef,
    handlePointerDown,
  }
}
