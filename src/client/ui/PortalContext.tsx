import {
  createContext,
  useContext,
  useEffect,
  type ComponentType,
  type ReactNode,
} from 'react'

export interface DocumentPortalProps {
  readonly children?: ReactNode
  readonly onKeyDown?: (event: KeyboardEvent) => void
  readonly onKeyDownCapture?: (event: KeyboardEvent) => void
}

export type DocumentPortalComponent = ComponentType<DocumentPortalProps>
export type DocumentPortalFactory = () => DocumentPortalComponent

const InlineDocumentPortal: DocumentPortalComponent = ({
  children,
  onKeyDown,
  onKeyDownCapture,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      onKeyDown?.(event)
    }
    const handleKeyDownCapture = (event: KeyboardEvent): void => {
      onKeyDownCapture?.(event)
    }
    document.addEventListener('keydown', handleKeyDown)
    if (onKeyDownCapture !== undefined) {
      document.addEventListener('keydown', handleKeyDownCapture, true)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (onKeyDownCapture !== undefined) {
        document.removeEventListener('keydown', handleKeyDownCapture, true)
      }
    }
  }, [onKeyDown, onKeyDownCapture])
  return <>{children}</>
}

const PortalComponentContext =
  createContext<DocumentPortalComponent>(InlineDocumentPortal)

export interface PortalProviderProps {
  useDocumentPortal?: DocumentPortalFactory
  children: ReactNode
}

function DefaultPortalProvider({ children }: { children: ReactNode }) {
  return (
    <PortalComponentContext.Provider value={InlineDocumentPortal}>
      {children}
    </PortalComponentContext.Provider>
  )
}

function HostPortalProvider({
  useDocumentPortal,
  children,
}: {
  useDocumentPortal: DocumentPortalFactory
  children: ReactNode
}) {
  const portalComponent = useDocumentPortal()
  return (
    <PortalComponentContext.Provider value={portalComponent}>
      {children}
    </PortalComponentContext.Provider>
  )
}

export function PortalProvider({
  useDocumentPortal,
  children,
}: PortalProviderProps) {
  if (!useDocumentPortal) {
    return <DefaultPortalProvider>{children}</DefaultPortalProvider>
  }
  return (
    <HostPortalProvider useDocumentPortal={useDocumentPortal}>
      {children}
    </HostPortalProvider>
  )
}

export function useDocumentPortalComponent(): DocumentPortalComponent {
  return useContext(PortalComponentContext)
}
