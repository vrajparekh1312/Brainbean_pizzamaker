import { useCallback, useEffect, useState } from 'react'
import { StoreProvider } from './context/StoreContext'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { CategoryBento } from './components/sections/CategoryBento'
import { MenuSection } from './components/sections/MenuSection'
import { DealsSection } from './components/sections/DealsSection'
import { CateringSection } from './components/sections/CateringSection'
import { AboutSection } from './components/sections/AboutSection'
import { PaymentSection } from './components/sections/PaymentSection'
import { WhyChooseUs } from './components/sections/WhyChooseUs'
import { VideoStory } from './components/sections/VideoStory'
import { Testimonials } from './components/sections/Testimonials'
import { StoreLocator } from './components/sections/StoreLocator'
import { AppPromo } from './components/sections/AppPromo'
import { StoreModal } from './components/modals/StoreModal'
import { AppDownloadWidget } from './components/modals/AppDownloadWidget'

function scrollToHash(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const id = hash.replace(/^#/, '')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function App() {
  const [storeModalOpen, setStoreModalOpen] = useState(false)
  const [pathname, setPathname] = useState(() => window.location.pathname)

  const openStoreModal = useCallback(() => setStoreModalOpen(true), [])
  const closeStoreModal = useCallback(() => setStoreModalOpen(false), [])

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((href) => {
    const url = new URL(href, window.location.origin)
    if (url.pathname !== window.location.pathname || url.search !== window.location.search) {
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
      setPathname(url.pathname)
    }

    if (url.hash) {
      requestAnimationFrame(() => scrollToHash(url.hash))
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const renderPage = () => {
    if (pathname === '/menu') return <MenuSection />
    if (pathname === '/deals') {
      return (
        <>
          <DealsSection />
          <PaymentSection />
        </>
      )
    }
    if (pathname === '/catering') return <CateringSection />
    if (pathname === '/about') return <AboutSection />

    return (
      <>
        <Hero onNavigate={navigate} />
        <CategoryBento onNavigate={navigate} />
        <WhyChooseUs />
        <VideoStory />
        <Testimonials />
        <StoreLocator onNavigate={navigate} />
        <AppPromo />
      </>
    )
  }

  return (
    <StoreProvider>
      <Header pathname={pathname} onNavigate={navigate} onOpenStore={openStoreModal} />

      <main>{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <AppDownloadWidget />
      <StoreModal open={storeModalOpen} onClose={closeStoreModal} />
    </StoreProvider>
  )
}
