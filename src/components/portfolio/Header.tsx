import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { useLanguage, Language } from '@/contexts/LanguageContext'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import profilePicture from '@/assets/pdp_othmane_sans_background.png'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'education', label: t('nav.education') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'certifications', label: t('nav.certifications') },
    { id: 'awards', label: t('nav.awards') },
    { id: 'contact', label: t('nav.contact') },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const languages = [
    { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
    { code: 'fr' as Language, name: 'Français', flag: '🇫🇷' },
    { code: 'ar' as Language, name: 'العربية', flag: '🇸🇦' },
  ]

  return (
    <header 
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-lg transform translate-y-0' 
          : 'bg-transparent transform translate-y-0'
      }`}
    >
      <nav className="container-responsive">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Profile Picture Logo */}
          <button
            type="button"
            aria-label={t('nav.home')}
            className="group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            onClick={() => scrollToSection('home')}
          >
            <img
              src={profilePicture}
              alt="Othmane Abderrazik"
              className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover border-2 border-primary/20 group-hover:border-primary transition-all duration-200 group-hover:scale-105"
              onError={(e) => {
                // Fallback to text logo if image fails to load
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            {/* Fallback text logo (hidden by default) */}
            <div 
              className="text-2xl font-bold gradient-text hidden"
              style={{ display: 'none' }}
            >
              OA
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative rounded-lg px-3 py-2 text-sm font-medium text-foreground/70 transition-colors duration-200 group hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-primary/[0.07] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rtl:origin-right rounded-lg"></div>
                
                {/* Sliding underline */}
                <div className="absolute bottom-0 inset-x-3 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                
                {/* Text with subtle animation */}
                <span className="relative z-10 group-hover:translate-y-[-1px] transition-transform duration-200">
                  {item.label}
                </span>
                
              </button>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10" aria-label={t('nav.language')}>
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`flex items-center gap-2 ${
                      language === lang.code ? 'bg-primary/10' : ''
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-10 w-10"
              aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="lg:hidden absolute top-full inset-x-0 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-background/95 backdrop-blur-xl border-b border-border shadow-lg">
            <div className="py-4 space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative block w-full overflow-hidden px-6 py-4 text-start text-foreground/80 transition-all duration-300 group hover:bg-gradient-to-r hover:from-primary/10 hover:to-transparent hover:text-primary hover:translate-x-2 rtl:hover:-translate-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  {/* Mobile menu item glow effect */}
                  <div className="absolute start-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-primary/60 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center"></div>
                  
                  {/* Content */}
                  <span className="relative z-10 group-hover:font-semibold transition-all duration-200">
                    {item.label}
                  </span>
                  
                  {/* Ripple effect */}
                  <div className="absolute inset-0 bg-primary/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full blur-sm"></div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Header
