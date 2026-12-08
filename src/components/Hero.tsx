import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { BARBERSHOP_INFO, REAL_PHOTOS, buildWhatsAppUrl } from '../data/barbershop';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative bg-[#FAF9F6] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-[#111111]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#937030] mb-4 sm:mb-5">
              Seu estilo merece o melhor.
            </p>

            <h1 className="font-serif text-[clamp(2rem,4.6vw,4.15rem)] leading-[1.08] font-semibold tracking-tight text-[#0D0D0D] text-balance max-w-2xl">
              Mais que um corte. Uma{' '}
              <span className="text-[#B8924A] italic font-semibold">experiência</span>.
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg leading-relaxed text-[#424242] max-w-xl">
              Na Barbearia Macho Alfa, cada detalhe importa. Profissionais preparados, ambiente moderno e
              atendimento dedicado para valorizar seu estilo.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/60 hover:bg-[#1E1E1E] hover:border-[#B8924A] px-6 sm:px-7 py-4 text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <span>Agendar meu horário</span>
                <ArrowRight className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.6} />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111]/4 px-6 sm:px-7 py-4 text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <span>Conhecer serviços</span>
              </a>
            </div>

            {/* Clean unboxed Google Rating proof */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-[#111111]/10 flex flex-wrap items-center gap-x-5 gap-y-2 w-full sm:w-auto">
              <div className="flex items-center gap-1" aria-label="Avaliação de 4,8 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#B8924A] text-[#B8924A]"
                    strokeWidth={1.4}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase text-[#141414] tabular-nums">
                <span>
                  {BARBERSHOP_INFO.rating.score}/{BARBERSHOP_INFO.rating.max} Estrelas
                </span>
                <span aria-hidden="true" className="text-[#B8924A]">
                  ·
                </span>
                <span className="text-[#525252] font-medium">
                  {BARBERSHOP_INFO.rating.count} Avaliações
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Real Barber Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Subtle architectural gold offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 border border-[#B8924A]/45 pointer-events-none"
              />

              <div className="relative bg-[#111111] border border-[#111111]/15 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                <img
                  src={REAL_PHOTOS.barberAtChair}
                  alt="Profissional da Barbearia Macho Alfa em pé ao lado da cadeira de barbeiro clássica"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full aspect-[316/444] object-cover object-top block"
                />

                <div className="bg-[#0D0D0D] text-[#FAF9F6] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[#B8924A]/30">
                  <div>
                    <p className="font-serif text-base font-medium tracking-wide text-[#FAF9F6]">
                      {BARBERSHOP_INFO.name}
                    </p>
                    <p className="text-xs text-[#C7C2B8] mt-0.5">{BARBERSHOP_INFO.city}</p>
                  </div>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#C9A35B]">
                    Nossa Senhora do Carmo
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
