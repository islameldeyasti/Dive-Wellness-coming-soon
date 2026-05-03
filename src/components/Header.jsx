import { Link } from 'react-router-dom'
import Container from './Container'

const Header = () => {
  return (
    <header className="sticky inset-x-0 top-0 z-50 w-full bg-white text-dark shadow-[0_8px_30px_rgba(16,24,40,0.08)] transition-all duration-300">
      <Container>
        <div className="flex items-center py-1.5 md:py-2">
          <Link to="/" className="inline-flex items-center">
            <img src="/logo.webp" alt="Dive Wellness" className="h-16 w-auto align-middle sm:h-20 lg:h-24" />
          </Link>
        </div>
      </Container>
    </header>
  )
}

export default Header
