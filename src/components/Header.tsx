import { useEffect, useState } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { BARBERSHOP_INFO, buildWhatsAppUrl } from '../data/barbershop';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#111111]/10 shadow-[0_2px_18px_rgba(0,0,0,0.04)]'
          : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-[#111111]/6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#inicio"
          className="font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-sm"
        >
          {BARBERSHOP_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium tracking-wide text-[#3A3A3A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#B8924A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/50 hover:border-[#B8924A] hover:bg-[#1B1B1B] px-4 lg:px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C9A35B]" strokeWidth={1.6} />
            <span>Agendar horário</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#111111] border border-[#111111]/12 hover:border-[#B8924A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#FAF9F6] border-t border-[#111111]/10 px-5 sm:px-6 py-5 shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-base font-medium text-[#1F1F1F] border-b border-[#111111]/6 hover:text-[#937030] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/60 py-3.5 px-5 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#1B1B1B] transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.6} />
              <span>Agendar horário</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
