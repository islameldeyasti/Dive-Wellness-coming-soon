import Container from './Container'
import { Link } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Mission', to: '/mission' },
  { label: 'Products', to: '/products' },
  { label: 'Partnership', to: '/partnership' },
  { label: 'Impact Hub', to: '/impact-hub' },
]

const partnerLinks = [
  { label: 'Partner With Us', to: '/partnership' },
]

const LinkGroup = ({ title, links }) => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-dark">{title}</h3>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="text-sm leading-relaxed text-dark/90 transition hover:text-[#23a8b2]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="w-full bg-[radial-gradient(circle_at_top_right,rgba(183,255,247,0.85),rgba(235,255,251,0.9)_35%,#f5fffd_65%,#edfbf8_100%)] text-dark">
      <Container>
        <div className="grid grid-cols-1 gap-8 border-t border-dark/15 py-10 text-center md:grid-cols-2 md:gap-10 md:py-12 md:text-left lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <a href="#home" className="inline-flex justify-center md:justify-start">
              <img src="/Dive_logo.svg" alt="Dive Wellness" className="h-20 w-auto md:h-24" />
            </a>
            <p className="text-xl font-medium leading-tight text-dark md:text-2xl">Nourish. Focus. Activate.</p>
            <p className="max-w-xs text-base leading-snug text-dark/85 md:max-w-sm md:text-lg">
              A wellness platform for modern lifestyles.
            </p>
          </div>

          <LinkGroup title="NAVIGATION" links={navigationLinks} />
          <LinkGroup title="PARTNERS" links={partnerLinks} />

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-dark">CONTACT</h3>
            <ul className="flex flex-col gap-2 text-base leading-relaxed text-dark/90 md:text-lg">
              <li>
                <a href="mailto:info@divewellnessglobal.com" className="transition hover:text-[#23a8b2]">
                  Email: info@divewellnessglobal.com
                </a>
              </li>
              <li>
                <a href="tel:+97317271425" className="transition hover:text-[#23a8b2]">
                  Tel: +973 17271425
                </a>
              </li>
              <li className="mt-1  text-dark">Address: Office 91</li>
              <li>Road 2835, Block 428, Seef</li>
              <li>Manama, Bahrain</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-dark/15 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-base text-dark/85 md:text-lg">© 2026 Dive Wellness. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
