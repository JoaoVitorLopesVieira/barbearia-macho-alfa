export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  description: string;
  /** Deixe vazio ou undefined para manter o preço oculto até ser informado */
  price?: string;
  visualType:
    | 'aparar-barba'
    | 'barba'
    | 'barba-navalha'
    | 'corte-navalha'
    | 'corte-tesoura'
    | 'corte-cabelo';
  photoCaption: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export interface OpeningHourItem {
  day: string;
  hours: string;
  isConfirmed: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  objectPosition?: string;
  aspectClass: string;
  spanClass: string;
}

export const BARBERSHOP_INFO = {
  name: 'Barbearia Macho Alfa',
  city: 'Unaí – MG',
  address: {
    street: 'Rua Francisco Rodrigues da Silva, 244',
    neighborhood: 'Nossa Senhora do Carmo',
    cityState: 'Unaí – MG',
    zip: 'CEP: 38610-200',
    fullFormatted:
      'Rua Francisco Rodrigues da Silva, 244, Nossa Senhora do Carmo, Unaí – MG, CEP: 38610-200',
  },
  phoneDisplay: '(38) 99852-4420',
  phoneHref: 'tel:+5538998524420',
  whatsappBaseUrl: 'https://wa.me/5538998524420',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Francisco+Rodrigues+da+Silva,+244,+Nossa+Senhora+do+Carmo,+Una%C3%AD+-+MG,+38610-200',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Rua+Francisco+Rodrigues+da+Silva,+244,+Nossa+Senhora+do+Carmo,+Una%C3%AD+-+MG,+38610-200&t=&z=16&ie=UTF8&iwloc=&output=embed',
  /** Link editável para a página oficial de avaliações no Google */
  googleReviewsUrl:
    'https://www.google.com/search?q=Barbearia+Macho+Alfa+Una%C3%AD+MG+avalia%C3%A7%C3%B5es',
  /** Link editável para o perfil oficial no Instagram */
  instagramHandle: '@barbeariamachoalfa',
  instagramUrl: 'https://www.instagram.com/',
  rating: {
    score: '4,8',
    max: '5',
    count: 33,
  },
};

export function buildWhatsAppUrl(serviceName?: string): string {
  if (!serviceName) {
    return `${BARBERSHOP_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
      'Olá! Gostaria de agendar um horário na Barbearia Macho Alfa.'
    )}`;
  }
  return `${BARBERSHOP_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    `Olá! Gostaria de agendar o serviço "${serviceName}" na Barbearia Macho Alfa.`
  )}`;
}

export const REAL_PHOTOS = {
  barberAtChair: '/assets/aistudio/1_9a70747e.PNG',
  fullTeam: '/assets/aistudio/2_47cdf2e6.PNG',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'aparar-a-barba',
    index: '01',
    name: 'Aparar a barba',
    description:
      'Alinhamento preciso dos contornos e controle de volume para manter a barba limpa, simétrica e bem desenhada.',
    visualType: 'aparar-barba',
    photoCaption: 'Precisão no contorno facial',
    imageSrc: '/assets/aistudio/Cortes_e_Barbas_851d8c9a.jfif',
    imageAlt: 'Alinhamento e acabamento preciso ao aparar a barba na Barbearia Macho Alfa',
    imagePosition: 'object-[50%_46%]',
  },
  {
    id: 'barba',
    index: '02',
    name: 'Barba',
    description:
      'Modelagem completa com preparação cuidadosa da pele e acabamento refinado para valorizar os traços do rosto.',
    visualType: 'barba',
    photoCaption: 'Cuidado completo e acabamento limpo',
    imageSrc: '/assets/aistudio/download__2__91e35612.jfif',
    imageAlt: 'Tratamento completo de barba com toalha quente e acabamento limpo na Barbearia Macho Alfa',
    imagePosition: 'object-[50%_46%]',
  },
  {
    id: 'barba-com-navalha',
    index: '03',
    name: 'Barba com navalha',
    description:
      'Barbear tradicional rente à pele com lâmina afiada, garantindo linhas definidas, suavidade e máximo conforto.',
    visualType: 'barba-navalha',
    photoCaption: 'Lâmina clássica de alta precisão',
    imageSrc: '/assets/aistudio/Beard_Trim_Dubai___Clean___Sharp_Grooming_affab52b.jfif',
    imageAlt: 'Barba com navalha feita com precisão e espuma de barbear na Barbearia Macho Alfa',
    imagePosition: 'object-[50%_45%]',
  },
  {
    id: 'corte-com-navalha',
    index: '04',
    name: 'Corte com navalha',
    description:
      'Acabamento técnico com navalha nos contornos, nuca e laterais para um resultado marcante e duradouro.',
    visualType: 'corte-navalha',
    photoCaption: 'Contornos definidos com maestria',
    imageSrc: '/assets/aistudio/Corte_de_cabelo__1__6495a9dd.jfif',
    imageAlt: 'Corte de cabelo com acabamento preciso na navalha na Barbearia Macho Alfa',
    imagePosition: 'object-[50%_40%]',
  },
  {
    id: 'corte-com-tesoura',
    index: '05',
    name: 'Corte com tesoura',
    description:
      'Técnica clássica executada fio a fio para preservar o caimento natural, textura equilibrada e movimento.',
    visualType: 'corte-tesoura',
    photoCaption: 'Caimento natural e técnica artesanal',
    imageSrc:
      '/assets/aistudio/That_moment_when_everything_s_coming_together_and_you_can_already_tell_it_s_going_to_be_a_good_cut__19ee799c.jfif',
    imageAlt: 'Corte de cabelo com tesoura e pente executado com precisão na Barbearia Macho Alfa',
    imagePosition: 'object-[50%_42%]',
  },
  {
    id: 'corte-de-cabelo',
    index: '06',
    name: 'Corte de cabelo',
    description:
      'Corte personalizado conforme seu estilo e formato de rosto, unindo estética moderna e atenção aos detalhes.',
    visualType: 'corte-cabelo',
    photoCaption: 'Estilo sob medida para o dia a dia',
    imageSrc: '/assets/aistudio/download__3__631f96fd.jfif',
    imageAlt: 'Corte de cabelo masculino com acabamento em degradê na Barbearia Macho Alfa',
  },
];

/**
 * Horários editáveis. Apenas terça-feira possui horário confirmado na referência (abertura às 08:00).
 * Preencha os demais dias conforme a operação da barbearia.
 */
export const OPENING_HOURS: OpeningHourItem[] = [
  { day: 'Segunda-feira', hours: 'Horário a confirmar', isConfirmed: false },
  { day: 'Terça-feira', hours: 'Abertura às 08:00', isConfirmed: true },
  { day: 'Quarta-feira', hours: 'Horário a confirmar', isConfirmed: false },
  { day: 'Quinta-feira', hours: 'Horário a confirmar', isConfirmed: false },
  { day: 'Sexta-feira', hours: 'Horário a confirmar', isConfirmed: false },
  { day: 'Sábado', hours: 'Horário a confirmar', isConfirmed: false },
  { day: 'Domingo', hours: 'Horário a confirmar', isConfirmed: false },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'equipe-completa',
    src: REAL_PHOTOS.fullTeam,
    alt: 'Equipe completa de barbeiros da Barbearia Macho Alfa dentro da barbearia em Unaí - MG',
    title: 'Nossa Equipe',
    subtitle: 'Profissionais preparados e estrutura completa em Unaí',
    objectPosition: 'object-center',
    aspectClass: 'aspect-[358/426]',
    spanClass: 'md:col-span-6 lg:col-span-6',
  },
  {
    id: 'profissional-cadeira',
    src: REAL_PHOTOS.barberAtChair,
    alt: 'Barbeiro da Barbearia Macho Alfa em pé ao lado da cadeira clássica de couro preto',
    title: 'Atendimento Especializado',
    subtitle: 'Conforto e precisão em cada cadeira',
    objectPosition: 'object-top',
    aspectClass: 'aspect-[316/444]',
    spanClass: 'md:col-span-6 lg:col-span-6',
  },
];
