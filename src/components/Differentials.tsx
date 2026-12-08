import { motion } from 'motion/react';
import { Award, Armchair, UserCheck, ShieldCheck } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Award,
    title: 'Profissionais Qualificados',
    description: 'Atendimento realizado por profissionais preparados.',
  },
  {
    icon: Armchair,
    title: 'Ambiente Moderno',
    description: 'Estrutura moderna e confortável.',
  },
  {
    icon: UserCheck,
    title: 'Atendimento Personalizado',
    description: 'Atenção aos detalhes e ao estilo de cada cliente.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualidade e Higiene',
    description: 'Cuidado e organização em cada atendimento.',
  },
];

export function Differentials() {
  return (
    <section
      aria-label="Diferenciais da barbearia"
      className="bg-[#0D0D0D] text-[#FAF9F6] border-b border-[#B8924A]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-start lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-[#B8924A]/45 text-[#C9A35B] mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.35} />
                </div>
                <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF9F6]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B9B4AA]">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
