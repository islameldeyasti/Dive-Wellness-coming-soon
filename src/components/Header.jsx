import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from './Container'
import { useContactModal } from '../context/contactModalContext'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Our Mission', to: '/mission' },
  { label: 'Our Products', to: '/products' },
  { label: 'Partnership', to: '/partnership' },
  { label: 'Impact Hub', to: '/impact-hub' },
]

const Header = () => {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { openContactModal } = useContactModal()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky inset-x-0 top-0 z-50 w-full bg-white text-dark shadow-[0_8px_30px_rgba(16,24,40,0.08)] transition-all duration-300">
      <Container>
        <div className="flex items-center justify-between py-1.5 md:py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="inline-flex items-center">
            <img src="/Dive_logo.svg" alt="Dive Wellness" className="h-16 w-auto align-middle sm:h-20 lg:h-24" />
          </Link>

          <nav className="hidden items-center justify-self-center gap-8 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `border-b-2 border-transparent pb-1 text-base font-medium transition-all duration-300 xl:text-[17px] ${
                    isActive
                      ? 'border-[#2FA6A6] text-[#2FA6A6]'
                      : 'text-dark/75 hover:text-[#2FA6A6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden justify-self-end lg:block">
            <button
              type="button"
              onClick={() => openContactModal('Partner With Us')}
              className="rounded-full whitespace-nowrap border border-[#2FA6A6] px-5 py-2 text-sm font-semibold text-[#2FA6A6] transition-all duration-300 hover:bg-[#2FA6A6] hover:text-white xl:px-6 xl:text-[17px]"
            >
              Partner With Us
            </button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-dark transition hover:bg-dark/5 active:scale-95 lg:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <div className="flex h-5 w-6 flex-col items-center justify-between">
              <span
                className={`h-0.5 w-full rounded bg-[#1F8F8F] transition ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span
                className={`h-0.5 w-full rounded bg-[#1F8F8F] transition ${isMenuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`h-0.5 w-full rounded bg-[#1F8F8F] transition ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </div>
          </button>
        </div>
      </Container>

      {isMenuOpen ? (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setIsMenuOpen(false)} aria-hidden="true" />
          <div className="absolute inset-x-0 top-full z-50 max-h-[75vh] overflow-y-auto border-t border-dark/10 bg-white/95 shadow-xl backdrop-blur-md">
            <Container>
              <nav className="flex flex-col gap-2 py-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2 text-base font-medium transition-all duration-300 hover:bg-accent/10 hover:text-accent ${
                        isActive ? 'text-[#2FA6A6]' : 'text-dark/80'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false)
                    openContactModal('Partner With Us')
                  }}
                  className="mt-2 rounded-full border-2 border-[#2FA6A6] px-6 py-2 text-sm font-semibold text-[#2FA6A6] transition-all duration-300 hover:bg-[#2FA6A6] hover:text-white"
                >
                  Partner With Us
                </button>
              </nav>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Header
