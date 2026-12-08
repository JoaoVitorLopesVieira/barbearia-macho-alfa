import { motion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershop';

export function Reviews() {
  return (
    <section
      id="avaliacoes"
      className="bg-[#FAF9F6] py-14 sm:py-20 lg:py-28 border-b border-[#111111]/8"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-[#111111]/12 p-7 sm:p-12 lg:p-16 text-center relative"
        >
          {/* Subtle inner gold hairline frame */}
          <div
            aria-hidden="true"
            className="absolute inset-2.5 sm:inset-4 border border-[#B8924A]/25 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center">
            <p className="text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#937030] mb-4">
              Reputação Comprovada
            </p>

            <h2 className="font-serif text-[clamp(1.75rem,3.2vw,2.85rem)] leading-[1.15] font-semibold tracking-tight text-[#0D0D0D] text-balance max-w-2xl">
              A Confiança dos Nossos Clientes.
            </h2>

            {/* Five Gold Stars */}
            <div
              className="mt-7 sm:mt-8 flex items-center justify-center gap-2"
              aria-label="Cinco estrelas douradas"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-6 h-6 sm:w-7 sm:h-7 fill-[#B8924A] text-[#B8924A]"
                  strokeWidth={1.3}
                />
              ))}
            </div>

            {/* Score & Count */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5">
              <p className="font-serif text-[clamp(1.75rem,4.5vw,3rem)] font-semibold text-[#0D0D0D] tabular-nums">
                {BARBERSHOP_INFO.rating.score} de {BARBERSHOP_INFO.rating.max} estrelas
              </p>
            </div>

            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base font-medium tracking-wide text-[#525252] tabular-nums">
              Baseado em {BARBERSHOP_INFO.rating.count} avaliações no Google
            </p>

            <div className="mt-8 sm:mt-9 w-full sm:w-auto">
              <a
                href={BARBERSHOP_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/60 hover:bg-[#1E1E1E] hover:border-[#B8924A] px-5 sm:px-7 py-4 text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <span>Ver avaliações no Google</span>
                <ExternalLink className="w-4 h-4 text-[#C9A35B] shrink-0" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
