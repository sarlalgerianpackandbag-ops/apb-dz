/**
 * Textes légaux — modifiez librement titres et paragraphes ci-dessous.
 * Modèle neutre à faire valider par APB (et, si besoin, un juriste).
 */
export type LegalSection = { title: string; paragraphs: string[] };

export const privacy: LegalSection[] = [
  { title: "Responsable du traitement", paragraphs: ["Le site est édité par Algerian Pack and Bag (APB), dont le siège est situé Cité 1010 Logts, Bt 01, local N°07, Haï El Badr, Bachdjerah, Alger. Pour toute question relative à vos données : contact@apb-dz.com."] },
  { title: "Données collectées", paragraphs: ["Nous collectons uniquement les informations que vous saisissez dans nos formulaires (contact, demande de devis, rendez-vous, candidature) : nom, société, email, téléphone, message et, pour les candidatures, votre CV."] },
  { title: "Finalités", paragraphs: ["Ces données servent exclusivement à répondre à votre demande, à établir un devis, à organiser un rendez-vous ou à étudier votre candidature. Elles ne sont ni vendues ni cédées à des tiers."] },
  { title: "Durée de conservation", paragraphs: ["Les données sont conservées pendant la durée nécessaire au traitement de votre demande, puis supprimées ou archivées conformément à la réglementation applicable."] },
  { title: "Vos droits", paragraphs: ["Conformément à la loi n° 18-07 relative à la protection des personnes physiques dans le traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition. Pour l'exercer, écrivez à contact@apb-dz.com."] },
  { title: "Services tiers", paragraphs: ["La page Contact affiche une carte Google Maps, chargée uniquement lorsque vous faites défiler la page jusqu'à elle. Google peut alors déposer ses propres cookies."] },
];

export const terms: LegalSection[] = [
  { title: "Objet", paragraphs: ["Les présentes conditions encadrent l'utilisation du site d'Algerian Pack and Bag (APB). En naviguant sur le site, vous les acceptez."] },
  { title: "Contenu du site", paragraphs: ["Les informations publiées (produits, caractéristiques, services) sont fournies à titre indicatif et peuvent évoluer sans préavis. Seul un devis écrit d'APB engage l'entreprise."] },
  { title: "Propriété intellectuelle", paragraphs: ["Les textes, logos, photos et éléments graphiques du site sont la propriété d'APB. Toute reproduction sans autorisation écrite préalable est interdite."] },
  { title: "Responsabilité", paragraphs: ["APB s'efforce d'assurer l'exactitude des informations publiées mais ne peut garantir l'absence d'erreurs ni la disponibilité permanente du site."] },
  { title: "Liens externes", paragraphs: ["Le site peut contenir des liens vers des sites tiers (YouTube, LinkedIn, WhatsApp). APB n'est pas responsable de leur contenu."] },
  { title: "Droit applicable", paragraphs: ["Les présentes conditions sont régies par le droit algérien. Pour toute question : contact@apb-dz.com."] },
];
