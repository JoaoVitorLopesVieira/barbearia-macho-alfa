import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, X } from 'lucide-react';
import { REAL_PHOTOS } from '../data/barbershop';

interface LightboxPhoto {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section
      id="galeria"
      className="bg-white py-14 sm:py-20 lg:py-28 border-b border-[#111111]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-10 sm:pb-12 border-b border-[#111111]/10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#937030] mb-3">
              Portfólio & Estrutura Real
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#0D0D0D] text-balance">
              Conheça Nosso Espaço.
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#4A4A4A] max-w-md leading-relaxed">
            Estrutura moderna, iluminação planejada e uma equipe preparada para oferecer o melhor
            atendimento em Unaí.
          </p>
        </div>

        {/* Asymmetric Portfolio Composition preserving real faces & proportions */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Primary Large Frame: Full Team */}
          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 group border border-[#111111]/12 bg-[#FAF9F6] p-3 sm:p-4"
          >
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: REAL_PHOTOS.fullTeam,
                  alt: 'Toda a equipe da Barbearia Macho Alfa dentro da barbearia',
                  title: 'Equipe Barbearia Macho Alfa',
                  subtitle: 'Ambiente climatizado, iluminação linear moderna e bancadas individuais.',
                })
              }
              className="relative w-full overflow-hidden bg-[#111111] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              aria-label="Ampliar foto de toda a equipe Barbearia Macho Alfa"
            >
              <img
                src={REAL_PHOTOS.fullTeam}
                alt="Toda a equipe da Barbearia Macho Alfa dentro da barbearia"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-[358/426] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 w-10 h-10 bg-[#0D0D0D]/85 border border-[#B8924A]/50 text-[#FAF9F6] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.5} />
              </span>
            </button>
            <figcaption className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-serif text-lg font-semibold text-[#0D0D0D]">
                  Equipe Completa & Estrutura
                </p>
                <p className="text-sm text-[#555555]">
                  Profissionais alinhados e espaço amplo para seu conforto
                </p>
              </div>
              <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#937030] whitespace-nowrap">
                01 / Salão Principal
              </span>
            </figcaption>
          </motion.figure>

          {/* Right Column: Staggered Portrait + Chair Detail Craftsmanship */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 lg:mt-10">
            <motion.figure
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group border border-[#111111]/12 bg-[#FAF9F6] p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: REAL_PHOTOS.barberAtChair,
                    alt: 'Profissional da Barbearia Macho Alfa em pé ao lado da cadeira de barbeiro',
                    title: 'Atendimento & Cadeira Clássica',
                    subtitle: 'Conforto ergonômico e dedicação em cada atendimento.',
                  })
                }
                className="relative w-full overflow-hidden bg-[#111111] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                aria-label="Ampliar foto do profissional ao lado da cadeira"
              >
                <img
                  src={REAL_PHOTOS.barberAtChair}
                  alt="Profissional da Barbearia Macho Alfa em pé ao lado da cadeira de barbeiro"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[316/444] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 w-10 h-10 bg-[#0D0D0D]/85 border border-[#B8924A]/50 text-[#FAF9F6] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4 text-[#C9A35B]" strokeWidth={1.5} />
                </span>
              </button>
              <figcaption className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0D0D0D]">
                    Atendimento Especializado
                  </p>
                  <p className="text-sm text-[#555555]">Cuidado próximo e ambiente acolhedor</p>
                </div>
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#937030] whitespace-nowrap">
                  02 / Equipe
                </span>
              </figcaption>
            </motion.figure>

            {/* Architectural Detail Frame: Tufted Leather Barber Chair (lower crop, zero faces) */}
            <motion.figure
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="group border border-[#111111]/12 bg-[#FAF9F6] p-3 sm:p-4"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#111111]">
                <img
                  src={REAL_PHOTOS.barberAtChair}
                  alt="Detalhe da poltrona clássica de couro capitonê com acabamento em madeira e aço cromado"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_88%] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0D0D0D]">
                    Poltronas Clássicas
                  </p>
                  <p className="text-sm text-[#555555]">
                    Conforto em couro capitonê, madeira nobre e aço
                  </p>
                </div>
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#937030] whitespace-nowrap">
                  03 / Detalhes
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-[#0D0D0D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#141414] border border-[#B8924A]/40 p-3 sm:p-5 max-h-[92dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
              <p className="font-serif text-lg sm:text-xl font-semibold text-[#FAF9F6] truncate">
                {selectedPhoto.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar visualização"
                className="w-10 h-10 shrink-0 bg-[#0D0D0D] border border-[#B8924A]/50 text-[#FAF9F6] flex items-center justify-center hover:border-[#B8924A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-3 bg-[#0D0D0D] flex items-center justify-center overflow-hidden flex-1 min-h-0">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[65dvh] w-auto object-contain"
              />
            </div>

            <p className="pt-3 px-1 text-sm text-[#C7C2B8]">{selectedPhoto.subtitle}</p>
          </div>
        </div>
      )}
    </section>
  );
}
