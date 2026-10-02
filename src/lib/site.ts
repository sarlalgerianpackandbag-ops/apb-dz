export const services = [
  { slug: "production-emballage", title: "Production d'emballage", text: "Algerian Pack and Bag (APB) est une entreprise algérienne de premier plan dans la production de sacs tissés en polypropylène. Avec une capacité de production annuelle de 12 millions de sacs, nous sommes des experts reconnus dans le domaine de l'emballage depuis plus de 15 ans." },
  { slug: "assistance-technique", title: "Assistance technique", text: "En tant qu'entreprise algérienne de premier plan dans le domaine de l'emballage, nous offrons une assistance technique complète à nos clients. Notre équipe d'experts qualifiés est là pour vous accompagner à chaque étape du processus, de la conception de produits à la résolution des défis techniques." },
  { slug: "conseil-accompagnement", title: "Conseil & Accompagnement", text: "En tant qu'entreprise algérienne spécialisée dans l'emballage, nous offrons également des conseils et un accompagnement personnalisé à nos clients. Nous comprenons les défis auxquels vous êtes confrontés dans le domaine de l'emballage, c'est pourquoi notre équipe d'experts qualifiés est là pour vous fournir des recommandations avisées et des solutions adaptées à vos besoins spécifiques." },
  { slug: "support-normalisation", title: "Support de normalisation", text: "En tant qu'entreprise algérienne engagée, nous comprenons l'importance des normes de qualité et de sécurité dans l'industrie de l'emballage. Nous vous guidons et vous soutenons dans la conformité aux normes internationales en matière d'emballage, en fournissant des conseils d'experts et des solutions sur mesure." },
];

export const products = [
  { slug: "sacs-tisses-en-polypropylene", menu: "Sacs tissés en Polypropylène", title: "Sac en PP", ref: "PROFESSIONAL - SACPP 5-100", text: "Découvrez nos sacs tissés en polypropylène, la solution polyvalente pour tous vos besoins d'emballage. Légers, résistants et durables, ces sacs offrent une protection fiable pour divers produits. Leur conception tissée garantit une solidité exceptionnelle, les rendant parfaits pour le transport et le stockage. Choisissez nos sacs tissés en polypropylène pour une solution d'emballage efficace et économique." },
  { slug: "sacs-tisses-lamines-en-polypropylene", menu: "Sacs tissés laminés en Polypropylène", title: "Sacs laminés", ref: "PROFESSIONAL - SACPPL 5-100", text: "Découvrez nos sacs tissés laminés en polypropylène, une solution d'emballage résistante et protectrice. Grâce à leur laminage, ces sacs offrent une barrière efficace contre l'humidité et les contaminants. Parfaits pour les denrées alimentaires et les produits chimiques, ils garantissent la préservation de la qualité de vos produits." },
  { slug: "sacs-tisses-bopp", menu: "Sacs tissés BOPP", title: "Sacs BOPP", ref: "PROFESSIONAL - SACBOPP 5-100", text: "Découvrez nos sacs BOPP en polypropylène, une solution d'emballage moderne et attrayante. Dotés d'une finition brillante et d'une clarté exceptionnelle, ces sacs offrent une visibilité optimale de vos produits. Légers, résistants et durables, ils sont parfaits pour la présentation et la protection de diverses marchandises." },
  { slug: "toiles-tissees", menu: "Toiles tissées", title: "Toiles tissées", ref: "Professional - TPP", text: "Découvrez notre toile tissée en polypropylène, la solution idéale pour vos besoins de renforcement et de protection. Robuste et résistante, cette toile offre une durabilité exceptionnelle dans de nombreuses applications telles que les bâches, les sacs et les revêtements. Faites confiance à notre toile tissée en polypropylène pour une solution fiable et polyvalente." },
];

export const aboutLinks = [
  ["Qui sommes-nous", "qui-sommes-nous"], ["Pourquoi nous choisir", "pourquoi-nous-choisir"], ["Nos valeurs", "nos-valeurs"],
  ["Nos chiffres clés", "nos-chiffres-cles"], ["Notre équipe", "notre-equipe"], ["FAQ", "faq"], ["Témoignages", "temoignages"],
] as const;

/** Compteurs : laisser value à null tant que la donnée n'est pas fournie (la zone est alors masquée). */
export const stats: { label: string; value: number | null; suffix?: string }[] = [
  { label: "Années d'expérience", value: null },
  { label: "Sacs par an (capacité de production)", value: 12_000_000 },
  { label: "Partenaires", value: null },
  { label: "Satisfaction clients", value: null, suffix: " %" },
];

export const contact = {
  phones: ["+213 561 683 925", "+213 561 683 920"],
  email: "contact@apb-dz.com",
  youtube: "https://www.youtube.com/channel/UC9rBdtyzsg-xb5FrcPxndYA",
  linkedin: "https://www.linkedin.com/in/algerian-pack-and-bag-81192827b/",
  whatsapp: "https://wa.me/+213561683925",
};
