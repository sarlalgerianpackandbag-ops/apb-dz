export const services = [
  { slug: "production-demballage", title: "Production d'emballage", text: "Algerian Pack and Bag (APB) est une entreprise algérienne de premier plan dans la production de sacs tissés en polypropylène. Avec une capacité de production annuelle de 12 millions de sacs, nous sommes des experts reconnus dans le domaine de l'emballage depuis plus de 15 ans." },
  { slug: "assistance-technique", title: "Assistance technique", text: "En tant qu'entreprise algérienne de premier plan dans le domaine de l'emballage, nous offrons une assistance technique complète à nos clients. Notre équipe d'experts qualifiés est là pour vous accompagner à chaque étape du processus, de la conception de produits à la résolution des défis techniques." },
  { slug: "conseil-accompagnement", title: "Conseil & Accompagnement", text: "En tant qu'entreprise algérienne spécialisée dans l'emballage, nous offrons également des conseils et un accompagnement personnalisé à nos clients. Nous comprenons les défis auxquels vous êtes confrontés dans le domaine de l'emballage, c'est pourquoi notre équipe d'experts qualifiés est là pour vous fournir des recommandations avisées et des solutions adaptées à vos besoins spécifiques." },
  { slug: "support-de-normalisation", title: "Support de normalisation", text: "En tant qu'entreprise algérienne engagée, nous comprenons l'importance des normes de qualité et de sécurité dans l'industrie de l'emballage. Nous vous guidons et vous soutenons dans la conformité aux normes internationales en matière d'emballage, en fournissant des conseils d'experts et des solutions sur mesure." },
];

export const products = [
  { slug: "sacs-tisses-en-polypropylene", menu: "Sacs tissés en Polypropylène", title: "Sac en PP", ref: "PROFESSIONAL - SACPP 5-100", text: "Découvrez nos sacs tissés en polypropylène, la solution polyvalente pour tous vos besoins d'emballage. Légers, résistants et durables, ces sacs offrent une protection fiable pour divers produits. Leur conception tissée garantit une solidité exceptionnelle, les rendant parfaits pour le transport et le stockage. Choisissez nos sacs tissés en polypropylène pour une solution d'emballage efficace et économique." },
  { slug: "sacs-tisses-lamines-en-polypropylene", menu: "Sacs tissés laminés en Polypropylène", title: "Sacs laminés", ref: "PROFESSIONAL - SACPPL 5-100", text: "Découvrez nos sacs tissés laminés en polypropylène, une solution d'emballage résistante et protectrice. Grâce à leur laminage, ces sacs offrent une barrière efficace contre l'humidité et les contaminants. Parfaits pour les denrées alimentaires et les produits chimiques, ils garantissent la préservation de la qualité de vos produits." },
  { slug: "sacs-tisses-bopp", menu: "Sacs tissés BOPP", title: "Sacs BOPP", ref: "PROFESSIONAL - SACBOPP 5-100", text: "Découvrez nos sacs BOPP en polypropylène, une solution d'emballage moderne et attrayante. Dotés d'une finition brillante et d'une clarté exceptionnelle, ces sacs offrent une visibilité optimale de vos produits. Légers, résistants et durables, ils sont parfaits pour la présentation et la protection de diverses marchandises." },
  { slug: "toiles-tissees", menu: "Toiles tissées", title: "Toiles tissées", ref: "Professional - TPP", text: "Découvrez notre toile tissée en polypropylène, la solution idéale pour vos besoins de renforcement et de protection. Robuste et résistante, cette toile offre une durabilité exceptionnelle dans de nombreuses applications telles que les bâches, les sacs et les revêtements. Faites confiance à notre toile tissée en polypropylène pour une solution fiable et polyvalente." },
];

export const aboutLinks = [
  ["Qui sommes-nous", "qui"], ["Pourquoi nous choisir", "why"], ["Nos valeurs", "valeurs"],
  ["Nos chiffres clés", "realisation"], ["FAQ", "faq"], ["Témoignages", "temoignages"],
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

type Pair = [string, string];
const ppSpecs: Pair[] = [
  ["Longueur du sac", "50 à 130 cm"], ["Largeur du sac", "30 à 70 cm"], ["Impression", "1 à 4 couleurs"],
  ["Densité de la toile", "47 à 85 g/m²"], ["Lamination", "Non"], ["Couleur de la toile", "Oui / Non"], ["Traitement UV", "Oui / Non"],
];
const dims: Pair[] = [["5 kg", "51 × 30 ou 32 cm"], ["10 kg", "56 × 40 ou 42 cm"], ["25 kg", "80 × 50 cm"], ["50 kg", "100 × 60 cm"], ["100 kg", "120 × 70 cm"]];

/** Contenu des fiches produit. Toute section absente ou vide est masquée. */
export const productDetails: Record<string, { intro?: string; applications?: Pair[]; applicationsNote?: string; advantages?: Pair[]; specs?: Pair[]; dimensions?: Pair[] }> = {
  "sacs-tisses-en-polypropylene": {
    intro: "Les sacs tissés en polypropylène sont des emballages résistants et économiques pour transporter et stocker des produits en vrac, tels que le sucre, le riz, les aliments pour animaux, la farine, le malt, le charbon, etc. Ils sont fabriqués à partir d'une résine thermoplastique obtenue par polymérisation du propylène. Ils sont légers, respirants et peuvent être imprimés avec une qualité photo à des fins marketing. Ils sont également 100 % recyclables et adaptés aux machines de conditionnement manuelles ou automatiques.",
    applications: [["Agriculture", "céréales, graines, légumes, fruits"], ["Industrie alimentaire", "farines, sucres, épices, fruits secs, légumes secs"], ["Industrie chimique", "engrais, pesticides, produits pharmaceutiques"], ["Construction", "sable, gravier, ciment"], ["Commerce de détail", "jouets, articles de sport, articles ménagers"]],
    applicationsNote: "En résumé, le sac tissé en polypropylène est largement utilisé dans de nombreuses industries en raison de sa résistance, de sa légèreté et de sa facilité d'utilisation.",
    advantages: [["Durabilité", "extrêmement résistants et durables, idéaux pour une utilisation intensive"], ["Résistance à l'eau", ""], ["Facilité de nettoyage", ""], ["Légèreté", "faciles à transporter et à manipuler"], ["Réutilisables", "plus écologiques que les sacs plastiques jetables"], ["Personnalisables", "logos, images et textes, parfaits pour la promotion de la marque"], ["Économiques", "abordables"]],
    specs: ppSpecs, dimensions: dims,
  },
  "sacs-tisses-lamines-en-polypropylene": {
    intro: "Les sacs tissés laminés en polypropylène sont fabriqués à partir de tissu en polypropylène, un polymère thermoplastique. Ils sont renforcés par un revêtement laminé qui améliore leur résistance, leur durabilité et leur étanchéité.",
    applications: [["Emballage alimentaire", "riz, sucre, farine, céréales, légumes ; barrière efficace contre l'humidité, les odeurs et les contaminations"], ["Industrie agricole", "semences, aliments pour animaux, engrais ; résistance à la perforation et à la déchirure"], ["Construction", "ciment, sable, graviers ; excellente résistance à la rupture et à la déchirure"], ["Secteur chimique", "engrais, produits chimiques industriels, minéraux ; protection contre les fuites et les réactions chimiques indésirables"]],
    advantages: [["Résistance et durabilité", "perforation, déchirure, usure, charges lourdes, réutilisables"], ["Étanchéité", "humidité, poussière, odeurs, contaminations"], ["Personnalisation", "logo, informations produit, éléments graphiques"], ["Coût abordable", "excellent rapport qualité-prix"]],
    specs: ppSpecs.map(([k, v]) => [k, k === "Lamination" ? "16 à 30 g/m²" : v] as Pair), dimensions: dims,
  },
};
