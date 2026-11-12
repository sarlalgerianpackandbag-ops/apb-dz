/** Contenu des produits. Ajouter un produit = ajouter un objet. Toute section absente ou vide est masquée. */
export type Item = { title: string; text: string };
export type Product = {
  slug: string;
  name: string; // nom complet (H1, menu)
  title: string; // nom court (page liste)
  ref: string;
  summary: string; // description courte (page liste)
  image: string;
  imageAlt: string;
  intro: string;
  applicationsIntro?: string;
  applications?: Item[];
  applicationsConclusion?: string;
  advantagesTitle?: string;
  advantages?: Item[];
  specs?: [string, string][];
  dimensions?: [string, string, string][];
};

const ppSpecs: [string, string][] = [
  ["Longueur du sac (cm)", "50 à 130"],
  ["Largeur du sac (cm)", "30 à 70"],
  ["Impression", "1 à 4 couleurs"],
  ["Densité de la toile (g/m2)", "47 à 85"],
  ["Lamination (g/m2)", "Non"],
  ["Couleur de la toile", "Oui / Non"],
  ["Traitement UV", "Oui / Non"],
];
const bagDimensions: [string, string, string][] = [
  ["5 Kg", "51", "30 ou 32"],
  ["10 Kg", "56", "40 ou 42"],
  ["25 Kg", "80", "50"],
  ["50 Kg", "100", "60"],
  ["100 Kg", "120", "70"],
];

export const products: Product[] = [
  {
    slug: "sacs-tisses-en-polypropylene",
    name: "Sacs tissés en Polypropylène",
    title: "Sac en PP",
    ref: "PROFESSIONAL - SACPP 5-100",
    summary: "Découvrez nos sacs tissés en polypropylène, la solution polyvalente pour tous vos besoins d'emballage. Légers, résistants et durables, ces sacs offrent une protection fiable pour divers produits. Leur conception tissée garantit une solidité exceptionnelle, les rendant parfaits pour le transport et le stockage. Choisissez nos sacs tissés en polypropylène pour une solution d'emballage efficace et économique.",
    image: "https://i0.wp.com/apb-dz.com/wp-content/uploads/2023/05/346102040_258015450132215_75030618567289147_n.jpg",
    imageAlt: "Sacs tissés en polypropylène fabriqués par Algerian Pack & Bag",
    intro: "Les sacs tissés en polypropylène sont des emballages résistants et économiques pour transporter et stocker des produits en vrac, tels que le sucre, le riz, les aliments pour animaux, la farine, le malt, le charbon, etc. Ils sont fabriqués à partir d'une résine thermoplastique obtenue par polymérisation du propylène. Ils sont légers, respirants et peuvent être imprimés avec une qualité photo pour des fins marketing. Ils sont également 100% recyclables et adaptés aux machines de conditionnement manuelles ou automatiques.",
    applicationsIntro: "Le sac tissé en polypropylène est utilisé dans de nombreuses industries pour le transport et le stockage de produits en vrac. Voici quelques exemples d'utilisation de sacs tissés en polypropylène :",
    applications: [
      { title: "Agriculture", text: "les sacs tissés en polypropylène sont largement utilisés pour le transport et le stockage de produits agricoles tels que les céréales, les graines, les légumes, les fruits, etc." },
      { title: "Industrie alimentaire", text: "les sacs tissés en polypropylène sont utilisés pour le transport et le stockage de produits alimentaires tels que les farines, les sucres, les épices, les fruits secs, les légumes secs, etc." },
      { title: "Industrie chimique", text: "les sacs tissés en polypropylène sont utilisés pour le transport et le stockage de produits chimiques tels que les engrais, les pesticides, les produits pharmaceutiques, etc." },
      { title: "Construction", text: "les sacs tissés en polypropylène sont utilisés pour le transport et le stockage de matériaux de construction tels que le sable, le gravier, le ciment, etc." },
      { title: "Commerce de détail", text: "les sacs tissés en polypropylène sont utilisés pour le transport et le stockage de produits vendus en vrac tels que les jouets, les articles de sport, les articles ménagers, etc." },
    ],
    applicationsConclusion: "En résumé, le sac tissé en polypropylène est largement utilisé dans de nombreuses industries en raison de sa résistance, de son imperméabilité, de sa légèreté et de sa facilité d'utilisation.",
    advantagesTitle: "Avantages des sacs tissés en Polypropylène",
    advantages: [
      { title: "Durabilité", text: "les sacs tissés en polypropylène sont extrêmement résistants et durables, ce qui les rend idéaux pour une utilisation intensive." },
      { title: "Résistance à l'eau", text: "les sacs tissés en polypropylène sont résistants à l'eau, ce qui les rend parfaits pour le transport de produits humides ou mouillés." },
      { title: "Facilité de nettoyage", text: "les sacs tissés en polypropylène sont faciles à nettoyer et à entretenir, ce qui les rend pratiques pour une utilisation à long terme." },
      { title: "Légers", text: "les sacs tissés en polypropylène sont légers, ce qui les rend faciles à transporter et à manipuler." },
      { title: "Réutilisables", text: "les sacs tissés en polypropylène peuvent être réutilisés plusieurs fois, ce qui les rend plus écologiques que les sacs en plastique jetables." },
      { title: "Personnalisables", text: "les sacs tissés en polypropylène peuvent être personnalisés avec des logos, des images et des textes, ce qui les rend parfaits pour la promotion de la marque." },
      { title: "Économiques", text: "les sacs tissés en polypropylène sont abordables." },
    ],
    specs: ppSpecs,
    dimensions: bagDimensions,
  },
  {
    slug: "sacs-tisses-lamines-en-polypropylene",
    name: "Sacs tissés laminés en Polypropylène",
    title: "Sacs laminés",
    ref: "PROFESSIONAL - SACPPL 5-100",
    summary: "Découvrez nos sacs tissés laminés en polypropylène, une solution d'emballage résistante et protectrice. Grâce à leur laminage, ces sacs offrent une barrière efficace contre l'humidité et les contaminants. Parfaits pour les denrées alimentaires et les produits chimiques, ils garantissent la préservation de la qualité de vos produits.",
    image: "https://i0.wp.com/apb-dz.com/wp-content/uploads/2023/06/al-makam-4.jpg",
    imageAlt: "Sacs tissés laminés en polypropylène fabriqués par Algerian Pack & Bag",
    intro: "Les sacs tissés laminés en polypropylène sont des sacs fabriqués à partir de tissu en polypropylène, un polymère thermoplastique. Ces sacs sont renforcés avec un revêtement laminé pour améliorer leur résistance, leur durabilité et leur étanchéité.",
    applicationsIntro: "Voici quelques applications courantes des sacs tissés laminés en polypropylène :",
    applications: [
      { title: "Emballage alimentaire", text: "Les sacs tissés laminés en polypropylène sont souvent utilisés pour l'emballage de denrées alimentaires telles que le riz, le sucre, la farine, les céréales, les légumes, etc. Leur revêtement laminé garantit une barrière efficace contre l'humidité, les odeurs et les contaminations, assurant ainsi la fraîcheur et la qualité des produits alimentaires." },
      { title: "Industrie agricole", text: "Ces sacs sont largement utilisés dans le secteur agricole pour l'emballage de produits tels que les semences, les aliments pour animaux, les engrais, etc. Leur résistance à la perforation et à la déchirure les rend adaptés au stockage et au transport des produits agricoles." },
      { title: "Secteur de la construction", text: "Les sacs tissés laminés en polypropylène sont utilisés pour l'emballage de matériaux de construction tels que le ciment, le sable, les graviers, etc. Ils offrent une excellente résistance à la rupture et à la déchirure, ce qui les rend adaptés aux conditions difficiles sur les chantiers de construction." },
      { title: "Secteur chimique", text: "Ces sacs sont également utilisés pour l'emballage de produits chimiques tels que les engrais, les produits chimiques industriels, les minéraux, etc. Leur revêtement laminé offre une protection supplémentaire contre les fuites et les réactions chimiques indésirables." },
    ],
    advantagesTitle: "Avantages des sacs tissés laminés en Polypropylène",
    advantages: [
      { title: "Résistance et durabilité", text: "Les sacs tissés laminés en polypropylène sont extrêmement résistants à la perforation, à la déchirure et à l'usure, ce qui les rend adaptés au transport et au stockage de charges lourdes. Ils peuvent être réutilisés plusieurs fois, ce qui en fait une option économique et écologique." },
      { title: "Étanchéité", text: "Grâce à leur revêtement laminé, ces sacs offrent une excellente barrière contre l'humidité, la poussière, les odeurs et les contaminations. Cela garantit la sécurité et la qualité des produits emballés, en particulier dans le cas de denrées alimentaires et de produits chimiques sensibles." },
      { title: "Personnalisation", text: "Les sacs tissés laminés en polypropylène peuvent être personnalisés selon les besoins de votre entreprise. Vous pouvez ajouter votre logo, des informations sur le produit ou tout autre élément graphique pour promouvoir votre marque et attirer l'attention des consommateurs." },
      { title: "Coût abordable", text: "Comparés à d'autres options d'emballage, les sacs tissés laminés en polypropylène offrent un excellent rapport qualité-prix. Ils sont généralement moins chers que les sacs en papier ou en plastique plus épais, tout en offrant une résistance et une durabilité similaires." },
    ],
    specs: ppSpecs.map(([k, v]) => [k, k.startsWith("Lamination") ? "16 à 30" : v] as [string, string]),
    dimensions: bagDimensions,
  },
  {
    slug: "sacs-tisses-bopp",
    name: "Sacs tissés BOPP",
    title: "Sacs BOPP",
    ref: "PROFESSIONAL - SACBOPP 5-100",
    summary: "Découvrez nos sacs BOPP en polypropylène, une solution d'emballage moderne et attrayante. Dotés d'une finition brillante et d'une clarté exceptionnelle, ces sacs offrent une visibilité optimale de vos produits. Légers, résistants et durables, ils sont parfaits pour la présentation et la protection de diverses marchandises.",
    image: "https://i0.wp.com/apb-dz.com/wp-content/uploads/2023/03/318554526_477705187801003_2225191302802041951_n.jpg",
    imageAlt: "Sacs tissés BOPP imprimés fabriqués par Algerian Pack & Bag",
    intro: "Les sacs tissés BOPP sont des sacs d'emballage hautement performants fabriqués à partir d'un matériau tissé en polypropylène orienté biaxialement. Le processus d'orientation biaxiale confère au matériau une résistance, une durabilité et une clarté exceptionnelles, en en faisant un choix idéal pour diverses applications d'emballage.",
    applications: [
      { title: "Industrie alimentaire", text: "Les sacs tissés BOPP sont largement utilisés dans l'industrie alimentaire pour l'emballage de produits tels que les snacks, les céréales, les fruits secs, les légumes, etc. Leur clarté optique permet de mettre en valeur les produits et de fournir une barrière efficace contre l'humidité, la graisse et les contaminants, préservant ainsi la qualité et la fraîcheur des aliments." },
      { title: "Secteur de la mode et du textile", text: "Les sacs tissés BOPP sont également utilisés dans l'industrie de la mode et du textile pour l'emballage de vêtements, de chaussures, d'accessoires, etc. Leur aspect esthétique attrayant et leur capacité à afficher des impressions de haute qualité en font un choix populaire pour les marques qui souhaitent présenter leurs produits de manière élégante." },
      { title: "Produits chimiques et industriels", text: "Les sacs tissés BOPP conviennent à l'emballage de produits d'entretien ou industriels grâce à leur résistance à la déchirure, à la perforation et aux fuites." },
      { title: "Horticulture et agriculture", text: "Les sacs tissés BOPP servent à l'emballage de fleurs, de plantes en pot et de bulbes, en alliant visibilité et protection." },
    ],
    advantagesTitle: "Avantages des sacs tissés BOPP",
    advantages: [
      { title: "Résistance supérieure", text: "le processus d'orientation biaxiale confère aux sacs tissés BOPP une résistance et une durabilité exceptionnelles." },
      { title: "Haute qualité d'impression", text: "les sacs tissés BOPP permettent des impressions de haute qualité qui mettent en valeur vos produits et votre marque." },
      { title: "Barrière efficace", text: "les sacs tissés BOPP offrent une barrière efficace contre l'humidité, la graisse et les contaminants." },
      { title: "Légers", text: "les sacs tissés BOPP sont légers, ce qui les rend faciles à transporter et à manipuler." },
      { title: "Polyvalence", text: "les sacs tissés BOPP conviennent à de nombreuses applications, de l'alimentaire à l'industrie en passant par l'horticulture." },
      { title: "Personnalisables", text: "les sacs tissés BOPP peuvent être personnalisés avec des logos, des images et des textes pour la promotion de la marque." },
      { title: "Économiques", text: "les sacs tissés BOPP offrent un excellent rapport qualité-prix." },
    ],
    specs: ppSpecs,
    dimensions: bagDimensions,
  },
  {
    slug: "toiles-tissees",
    name: "Toiles tissées",
    title: "Toiles tissées",
    ref: "PROFESSIONAL - TPP",
    summary: "Découvrez notre toile tissée en polypropylène, la solution idéale pour vos besoins de renforcement et de protection. Robuste et résistante, cette toile offre une durabilité exceptionnelle dans de nombreuses applications telles que les bâches, les sacs et les revêtements. Faites confiance à notre toile tissée en polypropylène pour une solution fiable et polyvalente.",
    image: "https://i0.wp.com/apb-dz.com/wp-content/uploads/2023/05/OIP-4.jpg",
    imageAlt: "Toile tissée en polypropylène fabriquée par Algerian Pack & Bag",
    intro: "Les toiles tissées en polypropylène sont des matériaux d'emballage fabriqués à partir de fibres de polypropylène tissées ensemble pour former une structure solide. Elles offrent une résistance et une durabilité exceptionnelles, les rendant idéales pour une variété d'applications d'emballage.",
    applications: [
      { title: "Sacs d'emballage", text: "les toiles tissées en polypropylène servent à la fabrication de sacs réutilisables à forte capacité de charge, pour remplacer le plastique à usage unique." },
      { title: "Bâches et couvertures", text: "les toiles tissées en polypropylène offrent une protection tout temps pour l'agriculture, les chantiers et le transport." },
      { title: "Revêtements industriels", text: "les toiles tissées en polypropylène protègent contre l'abrasion et les produits chimiques, notamment dans les secteurs pétrochimique et minier." },
    ],
    advantagesTitle: "Avantages des toiles tissées en polypropylène",
    advantages: [
      { title: "Résistance et durabilité", text: "les toiles tissées en polypropylène offrent une résistance et une durabilité exceptionnelles." },
      { title: "Légèreté", text: "les toiles tissées en polypropylène sont légères et faciles à manipuler." },
      { title: "Imperméabilité", text: "les toiles tissées en polypropylène résistent à l'eau et protègent les produits de l'humidité." },
      { title: "Polyvalence", text: "les toiles tissées en polypropylène conviennent à une grande variété d'applications d'emballage et de protection." },
    ],
    specs: [
      ["Largeur de la toile", "1 m, 1,5 m et 2 m"],
      ["Impression", "1 à 4 couleurs"],
      ["Densité de la toile (g/m2)", "100"],
      ["Couleur de la toile", "Oui / Non"],
      ["Traitement UV", "Oui (durabilité de 1 à 4 ans)"],
    ],
  },
];
