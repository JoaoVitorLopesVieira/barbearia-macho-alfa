import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { BARBERSHOP_INFO, REAL_PHOTOS, buildWhatsAppUrl } from '../data/barbershop';

export function About() {
  return (
    <section id="sobre" className="bg-[#F3F1EC] py-14 sm:py-20 lg:py-28 border-b border-[#111111]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Real Team Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[500px]">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 -translate-x-2 translate-y-2 border border-[#B8924A]/45 pointer-events-none"
              />
              <div className="relative bg-[#111111] border border-[#111111]/12 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                <img
                  src={REAL_PHOTOS.fullTeam}
                  alt="Equipe de profissionais da Barbearia Macho Alfa reunida dentro da barbearia em Unaí"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[358/426] object-cover object-center block"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#937030] mb-4">
              Sobre a Barbearia Macho Alfa
            </p>

            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,3.1rem)] leading-[1.12] font-semibold tracking-tight text-[#0D0D0D] text-balance">
              Um espaço feito para valorizar seu estilo.
            </h2>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg leading-relaxed text-[#383838]">
              A Barbearia Macho Alfa oferece um ambiente moderno, profissionais preparados e serviços
              especializados para quem valoriza um bom atendimento e um visual bem cuidado.
            </p>

            <div className="mt-7 sm:mt-8 pt-7 sm:pt-8 border-t border-[#111111]/10 grid grid-cols-2 gap-4 sm:gap-6">
              <div>
                <p className="font-serif text-xl sm:text-3xl font-semibold text-[#0D0D0D] tabular-nums">
                  Unaí – MG
                </p>
                <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#666666]">
                  Nossa Senhora do Carmo
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-3xl font-semibold text-[#B8924A] tabular-nums">
                  {BARBERSHOP_INFO.rating.score}/{BARBERSHOP_INFO.rating.max}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#666666]">
                  Avaliação no Google
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-9">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/60 hover:bg-[#1E1E1E] hover:border-[#B8924A] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.6} />
                <span>Fale conosco</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
