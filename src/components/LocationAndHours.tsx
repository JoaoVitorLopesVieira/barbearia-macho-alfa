import { motion } from 'motion/react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BARBERSHOP_INFO, OPENING_HOURS, buildWhatsAppUrl } from '../data/barbershop';

export function LocationAndHours() {
  return (
    <section id="contato" className="bg-[#F3F1EC] py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="pb-10 sm:pb-12 border-b border-[#111111]/10 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#937030] mb-3">
              Localização & Atendimento
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#0D0D0D] text-balance">
              Estamos Esperando Por Você!
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#4A4A4A] max-w-md leading-relaxed">
            Visite nossa unidade no bairro Nossa Senhora do Carmo ou entre em contato diretamente
            para reservar seu horário.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-stretch">
          {/* Left Column: Address, Contact Buttons & Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-6 sm:gap-8"
          >
            {/* Address & Phone Block */}
            <div className="bg-white border border-[#111111]/12 p-5 sm:p-8">
              <p className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#0D0D0D]">
                {BARBERSHOP_INFO.name.toUpperCase()}
              </p>

              <div className="mt-5 sm:mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#B8924A] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div className="text-sm sm:text-[15px] leading-relaxed text-[#2D2D2D]">
                    <p className="font-medium text-[#0D0D0D]">{BARBERSHOP_INFO.address.street}</p>
                    <p>{BARBERSHOP_INFO.address.neighborhood}</p>
                    <p>{BARBERSHOP_INFO.address.cityState}</p>
                    <p className="text-[#666666] tabular-nums">{BARBERSHOP_INFO.address.zip}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-[#111111]/8">
                  <Phone className="w-5 h-5 text-[#B8924A] shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666666]">
                      Telefone
                    </p>
                    <a
                      href={BARBERSHOP_INFO.phoneHref}
                      className="text-base font-semibold text-[#0D0D0D] hover:text-[#937030] transition-colors tabular-nums"
                    >
                      {BARBERSHOP_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0D0D0D] text-[#FAF9F6] border border-[#B8924A]/60 hover:bg-[#1E1E1E] hover:border-[#B8924A] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A35B] shrink-0" strokeWidth={1.6} />
                  <span>Chamar no WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BARBERSHOP_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-transparent text-[#0D0D0D] border border-[#111111]/25 hover:border-[#0D0D0D] hover:bg-[#111111]/4 px-4 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#937030] shrink-0" strokeWidth={1.6} />
                    <span>Como chegar</span>
                  </a>

                  <a
                    href={BARBERSHOP_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-transparent text-[#0D0D0D] border border-[#111111]/25 hover:border-[#0D0D0D] hover:bg-[#111111]/4 px-4 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#937030] shrink-0" strokeWidth={1.6} />
                    <span>Ligar agora</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Discreet Editable Opening Hours Card */}
            <div id="horarios" className="bg-white border border-[#111111]/12 p-5 sm:p-8">
              <div className="flex items-center gap-3 pb-4 border-b border-[#111111]/10">
                <Clock className="w-4 h-4 text-[#B8924A] shrink-0" strokeWidth={1.6} />
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0D0D0D]">
                  Horário de Funcionamento
                </h3>
              </div>

              <dl className="mt-4 divide-y divide-[#111111]/6 text-sm">
                {OPENING_HOURS.map((item) => (
                  <div
                    key={item.day}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1"
                  >
                    <dt
                      className={
                        item.isConfirmed
                          ? 'font-semibold text-[#0D0D0D]'
                          : 'font-medium text-[#525252]'
                      }
                    >
                      {item.day}
                    </dt>
                    <dd
                      className={`tabular-nums text-right ${
                        item.isConfirmed
                          ? 'font-semibold text-[#937030]'
                          : 'text-[#737373]'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs text-[#666666] leading-relaxed">
                Para confirmar horários disponíveis em outros dias, entre em contato pelo WhatsApp.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col bg-white border border-[#111111]/12 p-3 sm:p-4"
          >
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-[#E9E6DF] overflow-hidden border border-[#111111]/8">
              <iframe
                title="Localização da Barbearia Macho Alfa no Google Maps"
                src={BARBERSHOP_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[540px] border-0 grayscale-[20%] contrast-[1.03]"
                allowFullScreen
              />
            </div>

            <div className="pt-3 pb-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#555555]">
              <span>{BARBERSHOP_INFO.address.fullFormatted}</span>
              <a
                href={BARBERSHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#937030] hover:text-[#0D0D0D] transition-colors whitespace-nowrap"
              >
                Abrir no Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
