/**
 * Contenu détaillé des pages service — textes repris de apb-dz.com (verbatim, corrections typographiques uniquement).
 * Toute section absente ou vide est masquée.
 */
export type ServiceDetail = {
  intro: string[];
  gauge?: { value: number; label: string };
  body: string[];
  bullets: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "production-demballage": {
    intro: [
      "Nous proposons une large gamme d'emballages de différentes tailles et formes, conçus pour protéger et présenter vos produits de la meilleure façon possible. Nous proposons des sacs tissés en polypropylène personnalisables et imprimés pour la présentation de vos produits.",
    ],
    gauge: { value: 99, label: "Durabilité & Résistance" },
    body: [
      "Nous proposons une large gamme d'emballages de différentes tailles et formes, conçus pour protéger et présenter vos produits de la meilleure façon possible. Nous proposons des sacs tissés et des tissus imprimés pour la présentation de vos produits.",
      "Notre objectif est de fournir des emballages de qualité supérieure qui se distinguent par leurs designs originaux et leur qualité authentique. Nous utilisons des matériaux de qualité pour garantir la durabilité et leur fiabilité. Tous nos produits sont conçus pour s'adapter à la demande et aux exigences spécifiques des clients.",
      "Nous offrons également des services de personnalisation, ce qui signifie que nous pouvons personnaliser nos produits afin qu'ils s'adaptent parfaitement aux goûts et à la personnalité de votre entreprise.",
      "Nous proposons un large éventail de couleurs, de tailles et de finitions pour nos produits, ce qui leur permet de s'adapter à toutes sortes de produits. Outre nos produits d'emballage, nous proposons également des services de conception, de fabrication et de personnalisation.",
    ],
    bullets: [
      "Nous travaillons en étroite collaboration avec nos clients pour développer des emballages sur mesure et uniques.",
      "Nous assurons l'impression et les finitions de haute qualité pour votre emballage.",
      "Enfin, nous offrons également des prix compétitifs pour nos produits, ce qui rend notre gamme d'emballages abordable pour tous. Nous sommes déterminés à offrir le meilleur rapport qualité-prix pour nos clients.",
    ],
  },
  "assistance-technique": {
    intro: [
      "Chez Algerian Pack & Bag, nous sommes fiers de vous aider à gérer une partie de la chaîne logistique de vos produits. Nous offrons des services techniques pour vous aider à concevoir des sacs tissés en polypropylène adaptés à vos besoins spécifiques. De plus, nos conseils en matière de qualité, de sécurité et de durabilité pour nos produits garantiront une longue durée de vie à vos produits.",
    ],
    gauge: { value: 120, label: "Retour sur investissement" },
    body: [
      "Notre service d'assistance technique est conçu pour vous aider à trouver le type de sacs tissés idéal pour vos besoins.",
      "Nous pouvons vous aider à choisir entre différents types de tissus. Nous offrons également des conseils et des recommandations sur le style et le matériau à utiliser pour votre produit. Nous pouvons également vous aider à trouver la quantité appropriée de sacs à utiliser pour votre produit ainsi que les dimensions et le poids appropriés.",
      "Lorsque vous choisissez nos services d'assistance technique, nous pouvons également vous assister dans la personnalisation des couleurs, la sélection des motifs, le choix des fermetures à glissière, la prévention de l'usure et la conception de la fermeture du sac.",
    ],
    bullets: [
      "Algerian Pack & Bag peut offrir à ses partenaires des solutions d'emballage adaptées à leurs besoins spécifiques et déterminer les matériaux et les techniques de fabrication les plus appropriées à leurs produits.",
      "Algerian Pack & Bag offre à ses partenaires la possibilité de concevoir pour eux l'emballage de leurs produits à travers un packaging dédié et spécifique, une charte graphique personnalisée et un dimensionnement d'emballage à un coût abordable.",
      "Algerian Pack & Bag peut également aider à la conception et à la fabrication de produits spéciaux et personnalisés pour les besoins spécifiques des clients.",
    ],
  },
  "conseil-accompagnement": {
    intro: [
      "Algerian Pack & Bag offre des services sur mesure pour aider les clients à trouver le type de sac le plus adapté à leurs besoins. La société propose également des options personnalisées pour les sacs tissés en polypropylène, ce qui permet aux clients d'obtenir des produits qui leur correspondent.",
      "De plus, la société offre des conseils et un accompagnement personnalisés pour chaque étape, de la sélection des matériaux à la livraison finale.",
    ],
    gauge: { value: 95, label: "Réduction de pertes et économie" },
    body: [
      "Algerian Pack & Bag est une entreprise qui propose comme services le conseil et l'accompagnement de ses partenaires dans la conception de l'emballage de leurs produits.",
      "Nous offrons également des produits de qualité supérieure à un prix concurrentiel. Nous nous efforçons de fournir des solutions innovantes et adaptées à chaque client.",
      "Notre objectif est de fournir des produits et services de qualité et de créer des relations durables avec nos partenaires. Notre équipe est composée d'experts dans le domaine de l'emballage et de la fabrication de sacs tissés en polypropylène. Nous nous engageons à offrir à nos clients des produits et des services de qualité.",
    ],
    bullets: [
      "Une société spécialisée dans la production de sacs tissés comme Algerian Pack & Bag peut vous aider à développer un produit qui répond aux attentes et aux besoins de vos clients. Cela peut inclure des conseils sur le design et la taille du sac, et le type et la qualité des tissus à utiliser.",
      "Algerian Pack & Bag peut vous aider à acquérir des matières premières à des prix compétitifs et à développer un processus de production rentable et efficace.",
      "Algerian Pack & Bag peut vous aider à promouvoir et à vendre vos produits sur le marché. Ils peuvent vous fournir des conseils sur le marketing et la publicité, et peuvent même concevoir des emballages spécialisés pour vos produits.",
    ],
  },
  "support-de-normalisation": {
    intro: [
      "Le polypropylène est un matériau versatile et écologique qui offre aux fabricants et aux consommateurs des options d'emballage polyvalentes. Par conséquent, il existe plusieurs normes et règlements formulés pour améliorer la sécurité des produits destinés à être enveloppés par du polypropylène.",
    ],
    gauge: { value: 85, label: "Réduction de pertes et rentabilité" },
    body: [
      "Ces normes incluent des tests sur les propriétés physiques et chimiques, des restrictions pour les composés organiques volatils et des exigences de recyclage et de traçabilité. Les tests et les règlements sont essentiels pour s'assurer que l'utilisation du polypropylène est sans danger et optimale. Ils aident à éviter les problèmes liés à la toxicité des produits chimiques à l'usage alimentaire et à la santé humaine et animale. Ils favorisent également le recyclage, l'utilisation consciente et efficace des ressources et la préservation de l'environnement.",
      "Algerian Pack & Bag propose des services de support de normalisation pour les emballages en polypropylène et fournit des solutions personnalisées adaptées à vos besoins spécifiques. Algerian Pack & Bag travaille à améliorer la qualité de ses produits et services en termes de facilité d'utilisation et de satisfaction des clients souhaitant des emballages en polypropylène. Algerian Pack & Bag offre également des conseils sur les meilleures pratiques pour assurer l'efficacité et la sécurité des emballages.",
    ],
    bullets: [
      "Une sécurité consommateur accrue : le support et le soutien à la normalisation en termes d'emballage en polypropylène assurent que les produits sont emballés et stockés en toute sécurité et selon les normes internationales d'emballage.",
      "Économies de coûts : en réduisant les pertes de produit, la normalisation des emballages en polypropylène permet de réduire les coûts associés à l'emballage et à l'élimination des produits défectueux.",
      "Une meilleure présentation : grâce aux normes d'emballage en polypropylène, les consommateurs peuvent être sûrs que les produits qu'ils achètent sont bien estimés et attractivement conditionnés.",
      "Une meilleure protection : les normes d'emballage en polypropylène protègent les produits des dommages et des égratignures, et sont parfois également à l'épreuve des intempéries.",
      "Une diminution des déchets et des coûts d'expédition : la normalisation des emballages en polypropylène permet une réduction des déchets et alimente une plus grande efficacité des stocks. De plus, les emballages plus légers permettent d'économiser des frais de port et de transport.",
    ],
  },
};

/** Bloc commun aux quatre pages service sur apb-dz.com. */
export const serviceDemarche = {
  title: "Notre démarche est toujours en adéquation avec votre stratégie",
  text: "Nous nous engageons à proposer des emballages adaptés aux exigences et contraintes de votre activité. Ainsi, nous mettons en œuvre une démarche de recherche et de développement quotidienne et participons activement à la mise en place de solutions innovantes et à la modernisation de votre outil de production. Nous sommes à l'écoute de vos besoins, et vous offrons un accompagnement personnalisé pour vous permettre d'atteindre vos objectifs en termes de qualité et de coûts. Enfin, nous garantissons le respect des règles environnementales en élaborant une offre d'emballages éco-responsables qui sont énergétiquement peu consommateurs et en favorisant l'utilisation de matériaux recyclés.",
};

/** Blocs de la page d'index Services sur apb-dz.com. */
export const servicesIndexContent = {
  conseil: {
    eyebrow: "Meilleures Solutions",
    title: "Notre conseil est toujours en phase avec votre stratégie",
    text: "Une expérience de 15 ans dans l'industrie de l'emballage mise à votre disposition.",
  },
  vision: {
    title: "Une vision réelle en conformité avec votre stratégie",
    text: "Nos valeurs, c'est de vous apporter le meilleur de nous-mêmes.",
    cards: [
      {
        title: "Réactivité",
        text: "Une équipe de professionnels à votre écoute pour répondre au mieux à vos attentes. Notre devise est de garantir une proximité imparable afin de pérenniser et de développer un partenariat durable.",
      },
      {
        title: "Qualité",
        text: "Nous proposons des produits de qualité et adaptés aux besoins de nos partenaires selon les normes et standards appliqués sur le marché national et international.",
      },
      {
        title: "Meilleure offre",
        text: "Nous nous engageons à fournir à nos partenaires ou futurs partenaires des tarifs appropriés et étudiés, proposant ainsi le meilleur rapport qualité/prix.",
      },
    ],
  },
};
