export interface InterventionPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  procedures: string[];
  guideId: string;
  image?: string;
  imageAlt?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface ProcedureGuide {
  id: string;
  shortLabel: string;
  title: string;
  platform: string;
  typicalWindow: string;
  summary: string;
  items: ChecklistItem[];
}

export interface FacebookTopic {
  id: string;
  category: 'ANEF' | 'Séjour & Visas' | 'Nationalité';
  title: string;
  excerpt: string;
  actionLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ASSOCIATION_INFO = {
  name: 'IEF Immigration en France',
  officialName: 'I.E.F. Immigration en France',
  legalStatus: 'Association loi 1901 à but non lucratif',
  foundedDate: '21 octobre 2022',
  foundedYear: '2022',
  rna: 'W922019794',
  siren: '920 964 392',
  siret: '920 964 392 00012',
  ape: '94.99Z',
  joafeDate: '1er novembre 2022',
  joafePublication: '20220044',
  publicationDirector: 'Rémy AMSELLEM',
  address: '176 Avenue Charles de Gaulle, 92200 Neuilly-sur-Seine, France',
  phoneDisplay: '+33 6 99 67 00 80',
  phoneHref: 'tel:+33699670080',
  hours: '7j/7 · 09h00 – 19h00',
  email: 'assistance1.ief@gmail.com',
  facebookUrl: 'https://www.facebook.com/iefimmigration',
  messengerUrl: 'https://m.me/iefimmigration',
  officialSiteUrl: 'https://ief-immigrationenfrance.fr',
  facebookEmbedUrl:
    'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fiefimmigration&tabs=timeline&width=500&height=540&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId',
};

export const INTERVENTION_PILLARS: InterventionPillar[] = [
  {
    id: 'sejour',
    number: '01.',
    title: 'Titres de séjour & Renouvellements',
    subtitle: 'Dématérialisation ANEF · Préfectures',
    description:
      'Accompagnement complet face aux démarches dématérialisées : constitution du dossier, dépôt sur la plateforme ANEF, suivi des attestations de prolongation et gestion des blocages administratifs.',
    procedures: [
      'Renouvellement de carte de séjour temporaire ou pluriannuelle',
      'Demande de carte de résident de 10 ans',
      'Changement de statut (étudiant vers salarié, entrepreneur, VPF)',
      'Suivi de dossiers bloqués et prise de rendez-vous en préfecture',
    ],
    guideId: 'renouvellement-anef',
    image: '/src/assets/images/service_residency_dossier_fr_1797866162908.jpg',
    imageAlt:
      'Classeurs administratifs étiquetés Nationalité Française, Titres de Séjour et Visas sur un bureau en pierre et chêne clair',
  },
  {
    id: 'visas',
    number: '02.',
    title: 'Visas & Regroupement familial',
    subtitle: 'Long séjour · Vie privée et familiale',
    description:
      'Préparation rigoureuse des demandes de visas de long séjour, validation des VLS-TS dès l’arrivée en France et accompagnement des familles dans leurs démarches de réunification.',
    procedures: [
      'Visas long séjour (étudiant, salarié, visiteur, conjoint de Français)',
      'Validation en ligne du VLS-TS et convocation OFII',
      'Constitution de dossier de regroupement familial',
      'Recours gracieux en cas de refus de visa',
    ],
    guideId: 'visa-famille',
  },
  {
    id: 'travail',
    number: '03.',
    title: 'Autorisations de travail',
    subtitle: 'Salariés · Passeport Talent · Employeurs',
    description:
      'Appui technique et juridique pour l’obtention d’autorisations de travail auprès de la plateforme dédiée du ministère de l’Intérieur et sécurisation des contrats.',
    procedures: [
      'Dépôt de demande d’autorisation de travail (salarié / travailleur temporaire)',
      'Accompagnement Passeport Talent et professions libérales',
      'Admission exceptionnelle au séjour par le travail',
      'Vérification de la cohérence entre contrat, fiche de paie et diplôme',
    ],
    guideId: 'changement-statut',
  },
  {
    id: 'nationalite',
    number: '04.',
    title: 'Nationalité française',
    subtitle: 'Naturalisation par décret · Déclaration',
    description:
      'Vérification approfondie des critères de recevabilité, montage structuré du dossier ANEF et préparation sereine à l’entretien d’assimilation en préfecture.',
    procedures: [
      'Naturalisation par décret (conditions de résidence et d’insertion)',
      'Acquisition par mariage ou ascendant/fratrie de Français',
      'Vérification des actes d’état civil, apostilles et traductions assermentées',
      'Préparation méthodique à l’entretien d’assimilation',
    ],
    guideId: 'naturalisation',
    image: '/src/assets/images/service_naturalization_marianne_1796918603665.jpg',
    imageAlt: 'Façade en pierre calcaire d’une mairie française sous la lumière du matin',
  },
];

export const PROCEDURE_GUIDES: ProcedureGuide[] = [
  {
    id: 'renouvellement-anef',
    shortLabel: 'Renouvellement ANEF',
    title: 'Renouvellement de titre de séjour',
    platform: 'Téléservice ANEF ou Démarches Simplifiées',
    typicalWindow: 'Entre 4 et 2 mois avant expiration',
    summary:
      'Anticipez le dépôt afin d’éviter toute rupture de droits et d’obtenir votre attestation de prolongation d’instruction dans les délais.',
    items: [
      {
        id: 'rn-1',
        label: 'Passeport en cours de validité et titre de séjour actuel',
        detail: 'Pages d’identité, dates de validité et tampons d’entrée lisibles.',
      },
      {
        id: 'rn-2',
        label: 'e-Photo avec code numérique ANEF',
        detail: 'Réalisée en cabine agréée ou chez un photographe habilité (planche datée de moins de 6 mois).',
      },
      {
        id: 'rn-3',
        label: 'Justificatif de domicile de moins de 6 mois',
        detail: 'Facture d’eau, d’électricité, quittance de loyer ou attestation d’hébergement complète.',
      },
      {
        id: 'rn-4',
        label: 'Justificatifs de situation (travail, études ou famille)',
        detail: '3 derniers bulletins de salaire, certificat de scolarité ou preuves de vie commune.',
      },
      {
        id: 'rn-5',
        label: 'Timbre fiscal dématérialisé (si demandé à la remise)',
        detail: 'Montant variable selon la nature du titre renouvelé.',
      },
    ],
  },
  {
    id: 'changement-statut',
    shortLabel: 'Changement de statut',
    title: 'Passage vers salarié, entrepreneur ou talent',
    platform: 'ANEF & Plateforme Autorisation de travail',
    typicalWindow: 'Dès obtention du contrat ou promesse d’embauche',
    summary:
      'Le changement de statut nécessite une coordination rigoureuse entre votre dossier personnel et la démarche préalable de l’employeur.',
    items: [
      {
        id: 'cs-1',
        label: 'Autorisation de travail validée par l’employeur',
        detail: 'À déposer en amont sur le portail dédié du ministère de l’Intérieur.',
      },
      {
        id: 'cs-2',
        label: 'Contrat de travail ou promesse d’embauche signée',
        detail: 'Mentionnant la rémunération brute, la qualification et la durée du contrat.',
      },
      {
        id: 'cs-3',
        label: 'Dernier diplôme obtenu en France et relevés de notes',
        detail: 'Indispensable pour justifier l’adéquation entre formation et poste proposé.',
      },
      {
        id: 'cs-4',
        label: 'Titre de séjour actuel et passeport valide',
        detail: 'Votre droit au séjour doit être en cours de validité lors du dépôt.',
      },
      {
        id: 'cs-5',
        label: 'Justificatif de domicile récent et e-Photo',
        detail: 'Facture nominative ou dossier complet d’hébergement.',
      },
    ],
  },
  {
    id: 'naturalisation',
    shortLabel: 'Naturalisation',
    title: 'Demande d’acquisition de la nationalité française',
    platform: 'Portail ANEF — Accès à la nationalité',
    typicalWindow: 'Après 5 ans de résidence régulière (ou 2 ans selon diplôme)',
    summary:
      'Chaque pièce d’état civil étranger doit être récente, légalisée ou apostillée et traduite par un traducteur assermenté en France.',
    items: [
      {
        id: 'nat-1',
        label: 'Actes d’état civil complets et traduits',
        detail: 'Acte de naissance du demandeur et des parents, acte de mariage le cas échéant.',
      },
      {
        id: 'nat-2',
        label: 'Justificatifs de ressources des 3 dernières années',
        detail: 'Avis d’imposition sur le revenu, bordereau P237, contrats de travail et fiches de paie.',
      },
      {
        id: 'nat-3',
        label: 'Attestation de niveau de français (B1 oral et écrit minimum)',
        detail: 'Diplôme français ou test TCF/TEF reconnu en cours de validité.',
      },
      {
        id: 'nat-4',
        label: 'Casier judiciaire étranger (si moins de 10 ans en France)',
        detail: 'Délivré par les autorités des pays de résidence antérieure des 10 dernières années.',
      },
      {
        id: 'nat-5',
        label: 'Timbre fiscal de 55 € pour demande de naturalisation',
        detail: 'À acquérir en ligne ou en bureau de tabac habilité.',
      },
    ],
  },
  {
    id: 'visa-famille',
    shortLabel: 'Visas & Famille',
    title: 'Visa long séjour ou regroupement familial',
    platform: 'France-Visas · Consulat · OFII / ANEF',
    typicalWindow: '3 mois avant le départ envisagé',
    summary:
      'La cohérence des justificatifs financiers, d’hébergement et d’état civil conditionne l’instruction par le consulat ou l’OFII.',
    items: [
      {
        id: 'vf-1',
        label: 'Formulaire France-Visas complété et récépissé d’enregistrement',
        detail: 'Vérification de la catégorie exacte de visa long séjour.',
      },
      {
        id: 'vf-2',
        label: 'Preuves de liens familiaux légalisées',
        detail: 'Actes de mariage, livret de famille français ou actes de naissance des enfants.',
      },
      {
        id: 'vf-3',
        label: 'Justificatifs de logement et de ressources stables',
        detail: 'Bail locatif, surface habitable conforme et avis d’imposition ou fiches de paie.',
      },
      {
        id: 'vf-4',
        label: 'Passeport valide au moins 3 mois après la fin du visa',
        detail: 'Avec au minimum deux pages vierges.',
      },
    ],
  },
];

export const FACEBOOK_TOPICS: FacebookTopic[] = [
  {
    id: 'fb-anef',
    category: 'ANEF',
    title: 'Blocages sur l’ANEF : comment obtenir votre attestation de prolongation',
    excerpt:
      'Retrouvez sur notre page Facebook les démarches à suivre lorsque votre récépissé expire ou qu’un dossier reste bloqué en instruction.',
    actionLabel: 'Lire sur Facebook',
  },
  {
    id: 'fb-permanence',
    category: 'Séjour & Visas',
    title: 'Permanence téléphonique et orientation 7j/7 de 9h à 19h',
    excerpt:
      'Nos juristes et conseillers répondent chaque jour à vos interrogations urgentes concernant vos convocations en préfecture et visas.',
    actionLabel: 'Voir les horaires sur Facebook',
  },
  {
    id: 'fb-travail',
    category: 'Séjour & Visas',
    title: 'Métiers en tension et autorisations de travail : points de vigilance',
    excerpt:
      'Décryptage des pièces indispensables pour sécuriser votre demande d’autorisation de travail auprès de la préfecture.',
    actionLabel: 'Consulter la publication',
  },
  {
    id: 'fb-naturalisation',
    category: 'Nationalité',
    title: 'Préparer sereinement son dossier et son entretien de naturalisation',
    excerpt:
      'Conseils pratiques sur les actes d’état civil, la preuve de l’insertion professionnelle et les attendus de l’entretien d’assimilation.',
    actionLabel: 'Accéder aux conseils sur Facebook',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Qu’est-ce que l’association IEF Immigration en France ?',
    answer:
      'Fondée en octobre 2022 et déclarée sous le régime de la loi de 1901, I.E.F. Immigration en France est une association à but non lucratif basée à Neuilly-sur-Seine (92200). Notre équipe de spécialistes, juristes et conseillers accompagne les ressortissants étrangers face à la complexité et à la dématérialisation des démarches administratives.',
  },
  {
    id: 'faq-2',
    question: 'Comment fonctionne l’accompagnement face aux difficultés sur la plateforme ANEF ?',
    answer:
      'Nous analysons d’abord votre situation administrative pour identifier les pièces justificatives adaptées à votre statut. Nous vous aidons ensuite à structurer votre dossier, à éviter les motifs de classement sans suite sur l’ANEF et à assurer le suivi de votre demande jusqu’à l’obtention de votre titre.',
  },
  {
    id: 'faq-3',
    question: 'Quand puis-je contacter l’association par téléphone ou via Facebook ?',
    answer:
      'Notre accueil téléphonique est ouvert 7 jours sur 7, de 9h00 à 19h00, au +33 6 99 67 00 80. Vous pouvez également suivre nos actualités et nous écrire directement via notre page Facebook officielle facebook.com/iefimmigration ou par e-mail à assistance1.ief@gmail.com.',
  },
  {
    id: 'faq-4',
    question: 'L’association intervient-elle uniquement à Neuilly-sur-Seine et en Île-de-France ?',
    answer:
      'Bien que notre siège soit situé au 176 Avenue Charles de Gaulle à Neuilly-sur-Seine, la dématérialisation des préfectures permet à nos conseillers d’accompagner les adhérents sur l’ensemble du territoire français, à distance comme sur rendez-vous.',
  },
  {
    id: 'faq-5',
    question: 'Mes documents personnels restent-ils confidentiels ?',
    answer:
      'Oui. Chaque échange et chaque pièce transmise dans le cadre de l’étude de votre situation sont traités avec une stricte confidentialité par nos conseillers habilités, uniquement pour la préparation de votre démarche administrative.',
  },
];
