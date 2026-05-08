import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import ContactModal from '../components/ContactModal'

const ContactModalContext = createContext(null)

export const ContactModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('Start Your Journey')

  const openContactModal = useCallback((nextTitle) => {
    if (typeof nextTitle === 'string' && nextTitle.trim()) setTitle(nextTitle)
    else setTitle('Start Your Journey')
    setIsOpen(true)
  }, [])

  const closeContactModal = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({
      openContactModal,
      closeContactModal,
      isContactModalOpen: isOpen,
    }),
    [openContactModal, closeContactModal, isOpen],
  )

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <ContactModal isOpen={isOpen} onClose={closeContactModal} title={title} />
    </ContactModalContext.Provider>
  )
}

export const useContactModal = () => {
  const ctx = useContext(ContactModalContext)
  if (!ctx) throw new Error('useContactModal must be used within ContactModalProvider')
  return ctx
}

