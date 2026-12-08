import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/barbershop';
import { ServiceVisual } from './ServiceEmblem';

export function Services() {
  return (
    <section
      id="servicos"
      className="bg-[#FAF9F6] py-14 sm:py-20 lg:py-28 border-b border-[#111111]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-10 sm:pb-12 border-b border-[#111111]/10">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#937030] mb-3">
              Menu de Especialidades
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#0D0D0D] text-balance">
              Nossos Serviços
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#4A4A4A] max-w-md leading-relaxed">
            Precisão, cuidado e estilo em cada detalhe.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-white border border-[#111111]/10 hover:border-[#B8924A]/65 transition-colors duration-200 flex flex-col"
            >
              <ServiceVisual
                visualType={service.visualType}
                index={service.index}
                caption={service.photoCaption}
                imageSrc={service.imageSrc}
                imageAlt={service.imageAlt}
                imagePosition={service.imagePosition}
              />

              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0D0D0D] tracking-tight">
                      {service.name}
                    </h3>
                    {/* Preço editável: permanece oculto até ser informado em src/data/barbershop.ts */}
                    {service.price ? (
                      <span className="text-sm font-semibold text-[#937030] tabular-nums whitespace-nowrap">
                        {service.price}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4F4F4F]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 sm:mt-7 pt-5 border-t border-[#111111]/8">
                  <a
                    href={buildWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2.5 bg-[#0D0D0D] text-[#FAF9F6] hover:bg-[#1E1E1E] border border-transparent hover:border-[#B8924A]/60 px-4 sm:px-5 py-3.5 text-[11px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                  >
                    <span>Agendar pelo WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C9A35B] shrink-0" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
