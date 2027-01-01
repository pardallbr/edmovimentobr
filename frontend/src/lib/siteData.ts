export const instagramUrl = "https://www.instagram.com/edmovimento/";
export const googleProfileUrl =
  "https://www.google.com/maps/place/Psicomotricidade+-+Educa%C3%A7%C3%A3o+do+movimento/data=!4m2!3m1!1s0x0:0x8b07a5f92757dc0e";

export const DEFAULT_GOOGLE_RATING = 5.0;
export const DEFAULT_GOOGLE_REVIEWS_TOTAL = 79;

export type GoogleReviewItem = {
  author: string;
  rating: number;
  text: string;
  relativeTime?: string;
};

export type GoogleReviewsState = {
  rating: number;
  total: number;
  reviews: GoogleReviewItem[];
};

export const curatedGoogleReviews: GoogleReviewItem[] = [
  {
    author: "Fábio Pilon",
    rating: 5,
    text: "Meu filho faz aulas de psicomotricidade e estamos extremamente satisfeitos! O professor é um profissional excepcional, muito atencioso, dedicado e, acima de tudo, sabe lidar com crianças de uma maneira incrível. As atividades são muito bem conduzidas, sempre respeitando o ritmo de cada criança e estimulando o desenvolvimento motor, a coordenação e a confiança de forma leve, divertida e acolhedora.",
  },
  {
    author: "Sabrina Herrschaft",
    rating: 5,
    text: "Com certeza o melhor profissional que já conheci, extremamente comprometido e dedicado. Trabalha com amor e isso reflete nos resultados. É notável a evolução minha filha teve na parte de coordenação e equilíbrio. Só temos que agradecer e indicamos de olhos fechados!",
  },
  {
    author: "Helga Ribeiro Guimaraes Netto",
    rating: 5,
    text: "O meu filho desenvolveu muito depois que iniciou as atividades com o Tio Pardal. A fala melhorou, a parte motora melhorou e o planejamento motor também vimos grande melhora. Vinícius é alegre, carismático e competente no que faz. Os atendimentos sempre são divertidos e criativos! Só tenho a agradecer.",
  },
];

export const SERVICE_LINKS = [
  {
    href: "/psicomotricidade-autismo-tea-jundiai/",
    label: "Psicomotricidade para TEA",
    shortLabel: "Autismo (TEA)",
  },
  {
    href: "/avaliacao-psicomotora-jundiai/",
    label: "Avaliação Psicomotora",
    shortLabel: "Avaliação",
  },
  {
    href: "/psicomotricidade-tdah-coordenacao-jundiai/",
    label: "TDAH e Coordenação Motora",
    shortLabel: "TDAH e Coordenação",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};
