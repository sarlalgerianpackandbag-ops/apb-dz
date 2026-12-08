/**
 * Contenu centralisé des pages Services (prêt pour une traduction AR/EN ultérieure).
 * Règle : aucune donnée non validée par APB affichée comme un fait.
 * Faits validés : 12 millions de sacs/an, plus de 15 ans d'expérience, unité à Zaouia Bou-Haroun (Tipaza),
 * gamme PP / PP laminé / BOPP / toiles tissées.
 */
import { BadgeCheck, ClipboardCheck, Compass, Factory, FileSearch, Gauge, Globe, Layers, Leaf, LifeBuoy, Lightbulb, MessageSquare, PiggyBank, Printer, Ruler, ShieldCheck, Sprout, Tag, Target, Truck, Users, Warehouse, Wrench, Zap, type LucideIcon } from "lucide-react";

export type IconItem = { icon: LucideIcon; title: string; text: string };
export type Step = { title: string; text: string };
export type Faq = { q: string; a: string };

export interface Service {
  slug: string;
  title: string; // H1 de la page détail
  shortTitle: string; // nom court (cartes, fil d'Ariane)
  icon: LucideIcon;
  tagline: string;
  summary: string; // 2 lignes max (carte de l'index)
  keyPoints: [string, string, string];
  intro: [string, string];
  benefits: IconItem[];
  process: Step[];
  useCases: IconItem[];
  relatedProducts: string[]; // slugs de src/data/products.ts
  faq: Faq[];
  seo: { title: string; description: string };
  ctaLabel: string;
  advisorLink?: boolean;
}

const sectors = {
  agro: { icon: Warehouse, title: "Agroalimentaire", text: "Farine, semoule, sucre, légumes secs et autres denrées sèches." },
  agri: { icon: Sprout, title: "Agriculture", text: "Engrais, semences et aliments du bétail." },
  btp: { icon: Layers, title: "BTP", text: "Ciment, plâtre et autres matériaux de construction en poudre." },
  industrie: { icon: Factory, title: "Industrie", text: "Produits chimiques, granulés et matières premières industrielles." },
  distribution: { icon: Truck, title: "Distribution", text: "Distributeurs, importateurs et exportateurs qui conditionnent leurs marchandises." },
} satisfies Record<string, IconItem>;

export const services: Service[] = [
  {
    slug: "production-demballage",
    title: "Production d'emballage sur mesure en polypropylène",
    shortTitle: "Production d'emballage",
    icon: Factory,
    tagline: "Sacs tissés PP, laminés, BOPP et toiles tissées, fabriqués en Algérie pour protéger et valoriser vos produits.",
    summary: "Des sacs tissés et toiles en polypropylène fabriqués sur mesure dans notre unité de Tipaza.",
    keyPoints: ["Dimensions et couleurs sur mesure", "Impression de 1 à 4 couleurs", "12 millions de sacs par an"],
    intro: [
      "Nous fabriquons des emballages en polypropylène adaptés à votre produit : sacs tissés PP, sacs laminés, sacs BOPP et toiles tissées, dans les dimensions, grammages et couleurs dont vous avez besoin.",
      "Notre unité de Zaouia Bou-Haroun (Tipaza) produit 12 millions de sacs par an, avec plus de 15 ans d'expérience dans l'emballage.",
    ],
    benefits: [
      { icon: Ruler, title: "Sur mesure", text: "Dimensions, grammage et couleurs adaptés à votre produit." },
      { icon: Printer, title: "Impression soignée", text: "Impression et finitions de qualité pour valoriser votre marque." },
      { icon: Layers, title: "Large gamme", text: "Sacs PP, laminés, BOPP et toiles tissées, de 5 à 100 kg." },
      { icon: Gauge, title: "Capacité industrielle", text: "12 millions de sacs produits chaque année." },
      { icon: PiggyBank, title: "Rapport qualité/prix", text: "Des tarifs étudiés pour le meilleur rapport qualité/prix." },
      { icon: Leaf, title: "Éco-responsable", text: "Matériaux recyclés favorisés et procédés peu énergivores." },
    ],
    process: [
      { title: "Brief & analyse", text: "Nous étudions votre produit, son poids, son stockage et son transport." },
      { title: "Conception & BAT", text: "Nous définissons le sac et validons avec vous la maquette d'impression." },
      { title: "Fabrication", text: "Votre commande est produite dans notre unité de Tipaza." },
      { title: "Contrôle qualité", text: "Nous contrôlons les sacs avant expédition." },
      { title: "Livraison", text: "Vos emballages vous sont livrés selon le planning convenu." },
    ],
    useCases: [sectors.agro, sectors.agri, sectors.btp, sectors.industrie, sectors.distribution],
    relatedProducts: ["sacs-tisses-en-polypropylene", "sacs-tisses-lamines-en-polypropylene", "sacs-tisses-bopp", "toiles-tissees"],
    faq: [
      { q: "Peut-on personnaliser et imprimer nos sacs ?", a: "Oui. Les dimensions, le grammage et les couleurs sont adaptés à votre produit, avec une impression de 1 à 4 couleurs." },
      // TODO: À CONFIRMER par APB — quantité minimale de commande.
      { q: "Quelle est la quantité minimale de commande ?", a: "Elle dépend du type de sac et de l'impression. Indiquez votre besoin dans une demande de devis : nous vous répondons avec une proposition adaptée." },
      // TODO: À CONFIRMER par APB — délais de fabrication.
      { q: "Quels sont les délais de fabrication ?", a: "Les délais varient selon la quantité et la personnalisation. Ils vous sont précisés avec votre devis." },
      { q: "Quels matériaux proposez-vous ?", a: "Des sacs tissés en polypropylène (PP), des sacs tissés laminés en PP, des sacs tissés BOPP et des toiles tissées en polypropylène." },
      { q: "Comment obtenir un devis ?", a: "Remplissez notre formulaire de demande de devis en précisant le type de produit, la capacité et la quantité. Vous pouvez aussi nous appeler ou nous écrire sur WhatsApp." },
    ],
    seo: {
      title: "Production de sacs tissés PP sur mesure | APB",
      description: "Sacs tissés PP, laminés, BOPP et toiles tissées fabriqués sur mesure à Tipaza : 12 millions de sacs par an. Demandez votre devis gratuit à APB.",
    },
    ctaLabel: "Demander un devis gratuit",
  },
  {
    slug: "assistance-technique",
    title: "Assistance technique pour vos lignes d'ensachage et d'emballage",
    shortTitle: "Assistance technique",
    icon: Wrench,
    tagline: "Une équipe d'experts à vos côtés, de la conception du sac à la résolution de vos problèmes techniques.",
    summary: "Nos experts vous aident à choisir le bon sac et à résoudre vos difficultés d'ensachage.",
    keyPoints: ["Choix du sac adapté", "Diagnostic de vos problèmes", "Suivi après livraison"],
    intro: [
      "Le bon sac dépend de votre produit, de votre ligne d'ensachage et de vos conditions de stockage. Nos experts vous aident à choisir le tissu, les dimensions, le poids et la fermeture adaptés.",
      "En cas de difficulté (déchirure, mauvaise tenue, problème de manutention), nous analysons la situation et vous proposons une solution concrète.",
    ],
    benefits: [
      { icon: Target, title: "Sac adapté", text: "Aide au choix du sac le mieux adapté à votre produit." },
      { icon: Wrench, title: "Problèmes résolus", text: "Solutions aux difficultés d'ensachage et de manutention." },
      { icon: ShieldCheck, title: "Résistance & stockage", text: "Recommandations sur la résistance et les conditions de stockage." },
      { icon: Zap, title: "Réactivité", text: "Une équipe à votre écoute pour répondre rapidement." },
      { icon: LifeBuoy, title: "Suivi", text: "Un suivi après livraison pour s'assurer que tout fonctionne." },
    ],
    process: [
      { title: "Prise de contact", text: "Vous nous décrivez votre besoin ou votre difficulté." },
      { title: "Diagnostic", text: "Nous analysons votre produit, votre sac actuel et votre utilisation." },
      { title: "Recommandation", text: "Nous vous proposons le sac ou l'ajustement adapté." },
      { title: "Mise en œuvre", text: "Nous vous accompagnons lors de la mise en place de la solution." },
      { title: "Suivi", text: "Nous vérifions avec vous les résultats dans la durée." },
    ],
    useCases: [sectors.agro, sectors.agri, sectors.btp, sectors.industrie],
    relatedProducts: ["sacs-tisses-en-polypropylene", "sacs-tisses-lamines-en-polypropylene"],
    faq: [
      { q: "Sur quels sujets pouvez-vous nous aider ?", a: "Le choix du type de tissu, des dimensions et du poids du sac, la personnalisation des couleurs, le choix de la fermeture et la prévention de l'usure." },
      { q: "Nos sacs se déchirent pendant la manutention : que faire ?", a: "Contactez-nous : nous analysons votre produit et votre sac actuel pour vous recommander un sac plus résistant ou mieux adapté." },
      { q: "Comment bien stocker des sacs tissés ?", a: "Cela dépend du produit et du lieu. Pour un stockage humide ou en extérieur, nous vous conseillons sur la lamination et le traitement UV." },
      { q: "L'assistance technique est-elle réservée aux clients APB ?", a: "Parlez-nous de votre projet : nous étudions chaque demande pour vous proposer l'accompagnement adapté." },
    ],
    seo: {
      title: "Assistance technique emballage et ensachage | APB",
      description: "Choix du sac adapté, diagnostic des problèmes d'ensachage, conseils de résistance et de stockage : l'équipe technique d'APB vous accompagne. Contactez-nous.",
    },
    ctaLabel: "Parler à un expert",
  },
  {
    slug: "conseil-accompagnement",
    title: "Conseil et accompagnement pour optimiser votre packaging",
    shortTitle: "Conseil & Accompagnement",
    icon: Compass,
    tagline: "Des recommandations claires pour améliorer vos emballages, maîtriser vos coûts et soutenir votre stratégie.",
    summary: "Des recommandations personnalisées pour améliorer vos emballages et maîtriser vos coûts.",
    keyPoints: ["Audit de vos besoins", "Optimisation qualité/coût", "Partenariat durable"],
    intro: [
      "Nous étudions vos emballages actuels, vos contraintes et vos objectifs pour vous proposer des améliorations concrètes : choix des matériaux, conception, présentation de votre produit.",
      "Notre objectif : un emballage qui protège votre produit, valorise votre marque et reste maîtrisé en coût, dans le cadre d'un partenariat durable.",
    ],
    benefits: [
      { icon: FileSearch, title: "Audit des besoins", text: "Une analyse de vos emballages et de vos contraintes." },
      { icon: PiggyBank, title: "Qualité/coût optimisé", text: "Le bon niveau de qualité au juste prix." },
      { icon: Lightbulb, title: "Conception & matériaux", text: "Aide à la conception et au choix des matériaux." },
      { icon: Users, title: "Accompagnement personnalisé", text: "Un interlocuteur à l'écoute de votre activité." },
      { icon: Globe, title: "Vision long terme", text: "Un partenariat durable au service de votre stratégie." },
    ],
    process: [
      { title: "Écoute", text: "Nous faisons le point sur votre produit, votre marché et vos objectifs." },
      { title: "Audit", text: "Nous analysons vos emballages actuels et leurs coûts." },
      { title: "Recommandations", text: "Nous vous présentons des pistes d'amélioration claires." },
      { title: "Accompagnement", text: "Nous vous aidons à les mettre en œuvre." },
    ],
    useCases: [sectors.agro, sectors.agri, sectors.industrie, sectors.distribution],
    relatedProducts: ["sacs-tisses-bopp", "sacs-tisses-lamines-en-polypropylene"],
    faq: [
      { q: "En quoi consiste l'accompagnement ?", a: "Nous analysons vos besoins et vos emballages actuels, puis vous recommandons des solutions adaptées en qualité, en coût et en présentation." },
      { q: "Pouvez-vous nous aider à choisir entre PP, laminé et BOPP ?", a: "Oui. Le choix dépend de votre produit, de son stockage et de la présentation souhaitée. Notre Conseiller emballage en ligne vous donne aussi une première recommandation." },
      { q: "Pouvez-vous nous aider à réduire nos coûts d'emballage ?", a: "Nous étudions avec vous le bon équilibre entre qualité et coût pour proposer le meilleur rapport qualité/prix." },
      { q: "Comment démarrer ?", a: "Prenez rendez-vous avec notre équipe ou décrivez votre besoin dans une demande de devis." },
    ],
    seo: {
      title: "Conseil et accompagnement packaging | APB",
      description: "Audit de vos besoins, optimisation qualité/coût, choix des matériaux : APB vous accompagne pour améliorer vos emballages en polypropylène. Prenez rendez-vous.",
    },
    ctaLabel: "Prendre rendez-vous",
    advisorLink: true,
  },
  {
    slug: "support-de-normalisation",
    title: "Support de normalisation : emballages conformes aux normes de qualité et de sécurité",
    shortTitle: "Support de normalisation",
    icon: ShieldCheck,
    tagline: "Nous vous guidons vers la conformité aux normes applicables à vos emballages, sur le marché national comme à l'international.",
    summary: "Nous vous guidons vers des emballages conformes aux exigences de qualité et de sécurité.",
    keyPoints: ["Exigences applicables", "Conseils par secteur", "Anticipation export"],
    intro: [
      "Les emballages en polypropylène doivent répondre à des exigences de qualité et de sécurité qui varient selon votre produit et votre marché.",
      "Nous vous informons sur les exigences qui s'appliquent à votre activité et vous conseillons pour des emballages conformes, en Algérie comme à l'export.",
    ],
    benefits: [
      { icon: ClipboardCheck, title: "Exigences applicables", text: "Information sur les exigences qui concernent vos emballages." },
      // TODO: À CONFIRMER par APB — périmètre exact de l'aide à la préparation des dossiers.
      { icon: MessageSquare, title: "Préparation des dossiers", text: "Échange avec notre équipe sur les éléments à préparer." },
      { icon: BadgeCheck, title: "Conseils par secteur", text: "Des recommandations adaptées à votre activité." },
      { icon: Globe, title: "Anticipation export", text: "Les exigences des marchés étrangers prises en compte en amont." },
    ],
    process: [
      { title: "Identification", text: "Nous identifions votre produit et vos marchés cibles." },
      { title: "Analyse", text: "Nous faisons le point sur les exigences applicables." },
      { title: "Recommandations", text: "Nous vous conseillons sur l'emballage adapté." },
      { title: "Suivi", text: "Nous restons à vos côtés si vos exigences évoluent." },
    ],
    useCases: [sectors.agro, sectors.agri, sectors.industrie, sectors.distribution],
    relatedProducts: ["sacs-tisses-lamines-en-polypropylene", "sacs-tisses-en-polypropylene"],
    faq: [
      { q: "Pourquoi la normalisation des emballages est-elle importante ?", a: "Elle contribue à la sécurité de vos produits, limite les pertes et facilite l'accès à certains marchés." },
      { q: "Vos conseils concernent-ils aussi l'export ?", a: "Oui. Nous prenons en compte les exigences des marchés que vous visez pour anticiper vos besoins." },
      // TODO: À CONFIRMER par APB — normes et certifications précises.
      { q: "Quelles normes vos emballages respectent-ils ?", a: "Contactez-nous en précisant votre produit et votre marché : nous vous répondons sur les exigences qui vous concernent." },
      { q: "Comment nous faire accompagner ?", a: "Prenez rendez-vous avec notre équipe pour présenter votre projet." },
    ],
    seo: {
      title: "Support de normalisation des emballages | APB",
      description: "APB vous guide vers des emballages en polypropylène conformes aux exigences de qualité et de sécurité, en Algérie et à l'export. Parlez à un expert dès aujourd'hui.",
    },
    ctaLabel: "Parler à un expert",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Contenu de la page /services. */
export const servicesHub = {
  title: "Nos services",
  sub: "Du produit au conseil : un accompagnement complet pour vos emballages en polypropylène.",
  seo: {
    title: "Nos services d'emballage polypropylène | APB",
    description: "Production d'emballage sur mesure, assistance technique, conseil et support de normalisation : APB vous accompagne pour vos sacs tissés en polypropylène.",
  },
  reassurance: [
    { value: 12, suffix: " millions", label: "de sacs par an" },
    { value: 15, prefix: "+", suffix: " ans", label: "d'expérience" },
    { text: "100 %", label: "production algérienne" },
    { text: "Sur mesure", label: "accompagnement" },
  ] as { value?: number; prefix?: string; suffix?: string; text?: string; label: string }[],
  howTitle: "Comment nous travaillons",
  how: [
    { title: "Écoute", text: "Nous comprenons votre produit, vos contraintes et vos objectifs." },
    { title: "Proposition", text: "Nous vous recommandons la solution adaptée et vous adressons un devis." },
    { title: "Production / mise en œuvre", text: "Nous fabriquons vos emballages ou mettons en place l'accompagnement." },
    { title: "Suivi", text: "Nous restons à vos côtés après la livraison." },
  ] as Step[],
  whyTitle: "Pourquoi APB",
  why: [
    { icon: Zap, title: "Réactivité", text: "Une équipe de professionnels à votre écoute, pour un partenariat durable." },
    { icon: BadgeCheck, title: "Qualité", text: "Des produits adaptés aux normes et standards des marchés national et international." },
    { icon: Tag, title: "Meilleure offre", text: "Des tarifs étudiés pour le meilleur rapport qualité/prix." },
  ] as IconItem[],
  crossLinks: {
    title: "Vous ne savez pas quel emballage choisir ?",
    text: "Décrivez votre besoin à notre Conseiller emballage ou parcourez notre gamme de produits.",
  },
  finalCta: "Parlons de votre projet d'emballage",
};

export const otherServicesTitle = "Nos autres services";
