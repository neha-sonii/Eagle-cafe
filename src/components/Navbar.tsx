import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EagleLogo } from '@/components/EagleLogo';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Gallery', action: () => scrollToSection('gallery'), isAnchor: true },
    { name: 'Contact', action: () => scrollToSection('visit'), isAnchor: true },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-navy/95 backdrop-blur-md border-b border-white/10 py-3 shadow-lg' : 'bg-transparent py-3 md:py-5'
        }`}
      >
        <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
          <Link href="/">
            <EagleLogo variant="light" className="hover:opacity-90 transition-opacity" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isAnchor ? (
                <button
                  key={link.name}
                  onClick={link.action}
                  className="font-sans text-sm font-medium text-limestone/80 hover:text-gold transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  href={link.href!}
                  className={`font-sans text-sm font-medium uppercase tracking-wider transition-colors ${
                    location === link.href ? 'text-gold' : 'text-limestone/80 hover:text-gold'
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="outline"
              asChild
              className="border-gold text-gold hover:bg-gold hover:text-navy rounded-full font-bold tracking-wide uppercase text-xs px-6 h-10 transition-colors"
            >
              <a href="tel:+34722645666">Book a Table</a>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-limestone p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-navy/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-navy z-[70] flex flex-col p-6 shadow-2xl md:hidden border-l border-white/10"
            >
              <div className="flex justify-between items-center mb-12">
                <EagleLogo variant="light" className="scale-90 origin-left" />
                <button
                  className="text-limestone/70 hover:text-white p-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  link.isAnchor ? (
                    <button
                      key={link.name}
                      onClick={link.action}
                      className="text-left font-display text-2xl text-limestone hover:text-gold transition-colors"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      key={link.name}
                      href={link.href!}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display text-2xl transition-colors ${
                        location === link.href ? 'text-gold' : 'text-limestone hover:text-gold'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )
                ))}
              </div>

              <div className="mt-auto pb-8">
                <p className="text-limestone/50 font-sans text-sm mb-4">Walk-ins welcome</p>
                <Button
                  asChild
                  className="w-full bg-gold text-navy hover:bg-gold/90 rounded-full font-bold text-lg h-14"
                >
                  <a href="tel:+34722645666">Call to Book</a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
