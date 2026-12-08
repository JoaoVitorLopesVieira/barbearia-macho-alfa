import { ArrowRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BARBERSHOP_INFO, SERVICES, buildWhatsAppUrl } from '../data/barbershop';

const FOOTER_NAV = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
];

export function FinalCtaAndFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Seção 11: Chamada Final */}
      <section className="bg-[#0D0D0D] text-[#FAF9F6] py-16 sm:py-20 lg:py-28 border-t border-b border-[#B8924A]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] sm:tracking-[0.24em] uppercase text-[#C9A35B] mb-4 sm:mb-5">
            Barbearia Macho Alfa · Unaí – MG
          </p>

          <h2 className="font-serif text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.12] font-semibold tracking-tight text-[#FAF9F6] text-balance">
            Seu Próximo Corte Começa Aqui.
          </h2>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg leading-relaxed text-[#C7C2B8] max-w-2xl mx-auto">
            Venha conhecer a Barbearia Macho Alfa e descubra uma nova experiência em cuidado, estilo e
            atendimento.
          </p>

          <div className="mt-8 sm:mt-10 flex justify-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#B8924A] text-[#0D0D0D] hover:bg-[#CCA75E] px-6 sm:px-9 py-4 text-xs sm:text-[13px] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              <span>Agendar meu horário</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>

      {/* Seção 12: Rodapé */}
      <footer className="bg-[#080808] text-[#D8D3C8] pt-14 sm:pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-10 pb-12 sm:pb-14 border-b border-white/10">
            {/* Brand & Presentation */}
            <div className="lg:col-span-4">
              <a
                href="#inicio"
                className="font-serif text-2xl font-semibold tracking-tight text-[#FAF9F6]"
              >
                {BARBERSHOP_INFO.name}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[#A39E93] max-w-sm">
                Barbearia premium em Unaí – MG dedicada a entregar precisão técnica, conforto e
                atendimento personalizado em cada visita.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BARBERSHOP_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Barbearia Macho Alfa"
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-[#B8924A] px-3.5 py-2.5 text-xs text-[#FAF9F6] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.5} />
                  <span>{BARBERSHOP_INFO.instagramHandle}</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da Barbearia Macho Alfa"
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-[#B8924A] px-3.5 py-2.5 text-xs text-[#FAF9F6] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.5} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A35B] mb-4">
                Navegação
              </h3>
              <ul className="space-y-1.5 text-sm">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block py-1 text-[#B8B3A8] hover:text-[#FAF9F6] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A35B] mb-4">
                Serviços
              </h3>
              <ul className="space-y-1.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={buildWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1 text-[#B8B3A8] hover:text-[#FAF9F6] transition-colors"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A35B] mb-4">
                Contato & Endereço
              </h3>
              <ul className="space-y-3.5 text-sm text-[#B8B3A8]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#C9A35B] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>
                    {BARBERSHOP_INFO.address.street}
                    <br />
                    {BARBERSHOP_INFO.address.neighborhood}
                    <br />
                    {BARBERSHOP_INFO.address.cityState} · {BARBERSHOP_INFO.address.zip}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A35B] shrink-0" strokeWidth={1.5} />
                  <a
                    href={BARBERSHOP_INFO.phoneHref}
                    className="hover:text-[#FAF9F6] transition-colors tabular-nums"
                  >
                    {BARBERSHOP_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle
                    className="w-4 h-4 text-[#C9A35B] shrink-0"
                    strokeWidth={1.5}
                  />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    Atendimento via WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888379]">
            <p>
              © {currentYear} {BARBERSHOP_INFO.name}. Todos os direitos reservados.
            </p>
            <p>{BARBERSHOP_INFO.address.cityState}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
