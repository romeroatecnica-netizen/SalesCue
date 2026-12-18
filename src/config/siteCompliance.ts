import { LangCode } from '../types/salescue';

export interface RelatedToolItem {
  name: string;
  url: string;
  description: string;
}

export interface SiteComplianceCopy {
  headerCatalogLabel: string;
  relatedHeading: string;
  relatedSubtitle: string;
  relatedOpenLabel: string;
  relatedTools: RelatedToolItem[];
  editorialExtra: {
    whatItSolvesTitle: string;
    whatItSolvesBody: string;
    stepByStepTitle: string;
    stepByStepItems: [string, string, string];
    examplesTitle: string;
    examples: [
      { title: string; detail: string },
      { title: string; detail: string }
    ];
  };
  trust: {
    sectionTitle: string;
    aboutTitle: string;
    aboutParagraphs: [string, string, string];
    privacyTitle: string;
    privacyBody: string;
    privacyLinkLabel: string;
    cookiesTitle: string;
    cookiesBody: string;
    legalTitle: string;
    legalBody: string;
    contactTitle: string;
    contactBody: string;
    contactLinkLabel: string;
  };
  footerLinks: {
    catalog: string;
    privacy: string;
    cookies: string;
    legal: string;
    contact: string;
    about: string;
  };
  banner: {
    message: string;
    accept: string;
    reject: string;
    privacyLink: string;
  };
}

const EN_COMPLIANCE: SiteComplianceCopy = {
  headerCatalogLabel: '← All tools · bastelar.com',
  relatedHeading: 'Related tools',
  relatedSubtitle: 'Explore companion decision trainers and interactive guides in the bastelar.com global catalog.',
  relatedOpenLabel: 'Open tool',
  relatedTools: [
    {
      name: 'KenKenCue',
      url: 'https://bastelar.com/g/kenkencue/',
      description: 'Interactive arithmetic logic grid trainer with timed rounds, progressive hints, and shareable WhatsApp duels.',
    },
    {
      name: 'NegotiateCue',
      url: 'https://bastelar.com/g/negotiatecue/',
      description: 'Practical negotiation decision simulator focused on anchoring, give-get concessions, and mutual-gain agreements.',
    },
    {
      name: 'PitchCue',
      url: 'https://bastelar.com/g/pitchcue/',
      description: 'Structured B2B pitch and executive framing trainer with immediate feedback and peer challenge links.',
    },
  ],
  editorialExtra: {
    whatItSolvesTitle: 'What SalesCue Solves for Commercial Teams',
    whatItSolvesBody:
      'Most B2B revenue slippage happens in recurring, high-pressure moments: an unvetted single-threaded champion, a premature demo demand, a 20% price gap objection, or a quarter-end haircut ultimatum. SalesCue works as a fast, deterministic decision simulator so account executives, pre-sales leads, and commercial managers can rehearse optimal moves before live customer calls.',
    stepByStepTitle: 'How to Use This Decision Simulator Step by Step',
    stepByStepItems: [
      'Select a focus track (Commercial Strategy, Discovery & Prospecting, Objection Handling, Closing & Negotiation, or Review Mistakes), choose a difficulty tier, and set 5, 6, or 8 cases.',
      'Read the account briefing and equilibrium diagram, decide whether a 25-point tactical cue is worth the trade-off, and evaluate immediate feedback across Stakeholder Trust, Margin Defense, and Deal Progression.',
      'Export your local playbook notes or send your encoded #c= link on WhatsApp so teammates solve the exact same sequence and compare points, accuracy, streak, and speed.',
    ],
    examplesTitle: 'Two Practical B2B Decision Walkthroughs',
    examples: [
      {
        title: 'Example 1: Defending a 20% Price Gap Against a Low-Cost Rival',
        detail:
          'When a buyer asks for a reason not to pick a cheaper competitor, splitting the difference with an immediate 10% discount signals inflated initial pricing. Isolating total-cost risks—such as delayed onboarding, manual rework, and SLA downtime—equips your champion with a defensible ROI delta while preserving list margin.',
      },
      {
        title: 'Example 2: Handling a Quarter-End 25% Haircut Ultimatum',
        detail:
          'If Procurement demands a 25% annual cut on day 28 of the quarter, collapsing your unit rate poisons every future expansion and renewal. Holding unit rates firm while offering a phased seat ramp or trimmed initial deployment respects real cash caps without destroying deal economics.',
      },
    ],
  },
  trust: {
    sectionTitle: 'About bastelar.com, Privacy & Legal Transparency',
    aboutTitle: 'About bastelar.com',
    aboutParagraphs: [
      'bastelar.com is an independent digital catalog of practical interactive guides, decision simulators, and skill trainers designed to solve concrete day-to-day scenarios cleanly inside the browser without mandatory sign-ups or paywalls.',
      'Each tool in the catalog follows a structured editorial review focused on clarity, transparent scoring logic, accessible typography, and deterministic execution so users can inspect every trade-off immediately.',
      'Methodological note: SalesCue is an illustrative educational trainer running 100% locally in your browser. Scenarios, impact notes, and scoring models serve strictly as practical reference and do not constitute binding legal, financial, or commercial advice.',
    ],
    privacyTitle: 'Privacy Policy',
    privacyBody:
      'SalesCue operates entirely client-side with zero active advertising networks, zero third-party ad cookies, and no external AI API calls. Your scores, mistake queue, duel records, and notes never leave your device unless you voluntarily export a JSON file or share a challenge link.',
    privacyLinkLabel: 'Read full Privacy Policy on bastelar.com',
    cookiesTitle: 'Cookies & Local Storage Policy',
    cookiesBody:
      'This site does not set advertising or cross-site tracking cookies. It uses strictly technical browser storage (localStorage key salescue_v1_progress) solely to remember your chosen interface language, local best scores, missed cases for review, duel history, and personal notes. You can clear all local data anytime inside History & JSON.',
    legalTitle: 'Legal Notice',
    legalBody:
      'Published under bastelar.com. Responsible editorial contact for domain administration, intellectual property, and compliance inquiries: contacto@bastelar.com. All scenario texts and static interface assets are provided for informational and educational practice.',
    contactTitle: 'Contact & Privacy Rights',
    contactBody:
      'For technical support, scenario suggestions, corrections, or privacy rights inquiries, write directly to our editorial team.',
    contactLinkLabel: 'contacto@bastelar.com',
  },
  footerLinks: {
    catalog: 'bastelar.com Catalog',
    privacy: 'Privacy Policy',
    cookies: 'Cookies & Local Storage',
    legal: 'Legal Notice',
    contact: 'Contact',
    about: 'About Us',
  },
  banner: {
    message:
      'We only use strictly technical local storage for preferences and scores. Optional analytics require your explicit choice.',
    accept: 'Accept optional',
    reject: 'Technical only',
    privacyLink: 'Privacy Policy',
  },
};

const ES_COMPLIANCE: SiteComplianceCopy = {
  headerCatalogLabel: '← Volver al catálogo · bastelar.com',
  relatedHeading: 'Herramientas relacionadas',
  relatedSubtitle: 'Explora otros entrenadores interactivos y guías prácticas del catálogo global de bastelar.com.',
  relatedOpenLabel: 'Abrir herramienta',
  relatedTools: [
    {
      name: 'KenKenCue',
      url: 'https://bastelar.com/g/kenkencue/',
      description: 'Entrenador interactivo de lógica numérica con rondas cronometradas, pistas progresivas y duelos por WhatsApp.',
    },
    {
      name: 'NegotiateCue',
      url: 'https://bastelar.com/g/negotiatecue/',
      description: 'Simulador práctico de decisiones de negociación centrado en anclaje, concesiones recíprocas y acuerdos sostenibles.',
    },
    {
      name: 'PitchCue',
      url: 'https://bastelar.com/g/pitchcue/',
      description: 'Entrenador estructurado de presentación B2B y enfoque ejecutivo con feedback inmediato y retos compartibles.',
    },
  ],
  editorialExtra: {
    whatItSolvesTitle: 'Qué resuelve SalesCue para equipos comerciales',
    whatItSolvesBody:
      'La mayor parte de la pérdida de margen y los retrasos de cierre ocurren en situaciones repetitivas bajo presión: depender de un único champion sin presupuesto, peticiones prematuras de demo, objeciones de precio frente a rivales más baratos o ultimátums de fin de trimestre. SalesCue actúa como un simulador de decisiones determinista para practicar la respuesta óptima antes de enfrentarte al cliente real.',
    stepByStepTitle: 'Uso paso a paso del simulador comercial',
    stepByStepItems: [
      'Elige categoría (Estrategia Comercial, Descubrimiento y Prospección, Manejo de Objeciones, Cierre y Negociación o Repasar Fallos), nivel de dificultad y rondas de 5, 6 u 8 casos.',
      'Analiza el contexto de la cuenta y el esquema de equilibrio, valora si merece la pena usar una pista de 25 puntos y revisa al instante el efecto en confianza, defensa de margen y avance del trato.',
      'Guarda tus notas locales o comparte el enlace codificado #c= por WhatsApp para que tus compañeros resuelvan los mismos casos y comparen puntuación, aciertos, racha y tiempo.',
    ],
    examplesTitle: 'Ejemplos prácticos de esquema de decisión B2B',
    examples: [
      {
        title: 'Ejemplo 1: Defender una diferencia de precio del 20 % sin regalar margen',
        detail:
          'Ante un comprador que pide motivos para no elegir una opción más barata, partir la diferencia con un 10 % de descuento inmediato transmite que el precio inicial estaba inflado. Aislar el riesgo operativo y el coste de la inacción arma a tu contacto con argumentos financieros sólidos y mantiene intacta la tarifa.',
      },
      {
        title: 'Ejemplo 2: Gestionar un recorte exigido del 25 % al cierre del trimestre',
        detail:
          'Si Compras exige un recorte del 25 % el día 28 del trimestre, hundir el precio unitario perjudica futuras renovaciones y ampliaciones. Mantener firme la tarifa por licencia y proponer un despliegue escalonado o alcance inicial acotado respeta un techo real de caja sin destruir la economía del contrato.',
      },
    ],
  },
  trust: {
    sectionTitle: 'Sobre bastelar.com, Privacidad y Aviso Legal',
    aboutTitle: 'Quiénes somos · bastelar.com',
    aboutParagraphs: [
      'bastelar.com es un catálogo independiente de guías prácticas, simuladores de decisión y entrenadores interactivos diseñados para resolver situaciones reales directamente en el navegador, sin registros obligatorios ni barreras de entrada.',
      'Cada proyecto del catálogo se revisa con criterio editorial para ofrecer redacción clara, reglas transparentes, lectura accesible y ejecución determinista que permita analizar cada decisión comercial al instante.',
      'Nota metodológica: SalesCue es un entrenador educativo de carácter orientativo que se ejecuta al 100 % en local dentro de tu navegador. Sus casos, explicaciones y puntuaciones sirven como práctica formativa y no constituyen asesoramiento legal, financiero ni comercial vinculante.',
    ],
    privacyTitle: 'Política de Privacidad',
    privacyBody:
      'SalesCue funciona íntegramente en el navegador sin redes publicitarias activas, sin cookies publicitarias de terceros y sin llamadas a APIs externas de inteligencia artificial. Tus marcas, lista de fallos, duelos y notas permanecen en tu dispositivo salvo que exportes un archivo JSON o compartas un enlace de reto.',
    privacyLinkLabel: 'Consultar la Política de Privacidad completa en bastelar.com',
    cookiesTitle: 'Política de Cookies y Almacenamiento Local',
    cookiesBody:
      'Esta herramienta no instala cookies publicitarias ni de seguimiento entre sitios. Utiliza exclusivamente almacenamiento local estrictamente técnico (clave localStorage salescue_v1_progress) para recordar el idioma de la interfaz, mejores marcas, casos fallados para repaso, historial de duelos y notas personales. Puedes borrar todo en cualquier momento desde Historial y JSON.',
    legalTitle: 'Aviso Legal',
    legalBody:
      'Sitio publicado dentro del catálogo bastelar.com. Contacto oficial del responsable del dominio para cuestiones editoriales, legales o de cumplimiento: contacto@bastelar.com. Los textos y recursos estáticos tienen finalidad exclusivamente informativa y formativa.',
    contactTitle: 'Contacto y Derechos de Privacidad',
    contactBody:
      'Para soporte técnico, sugerencias de escenarios, correcciones o ejercicio de derechos de privacidad, escribe directamente a nuestro equipo.',
    contactLinkLabel: 'contacto@bastelar.com',
  },
  footerLinks: {
    catalog: 'Catálogo bastelar.com',
    privacy: 'Política de Privacidad',
    cookies: 'Cookies y Almacenamiento Local',
    legal: 'Aviso Legal',
    contact: 'Contacto',
    about: 'Sobre nosotros',
  },
  banner: {
    message:
      'Solo usamos almacenamiento técnico local para preferencias y puntuaciones. Cualquier analítica opcional requiere tu consentimiento.',
    accept: 'Aceptar opcional',
    reject: 'Solo técnico',
    privacyLink: 'Política de Privacidad',
  },
};

const DE_COMPLIANCE: SiteComplianceCopy = {
  ...EN_COMPLIANCE,
  headerCatalogLabel: '← Zur Übersicht · bastelar.com',
  relatedHeading: 'Ähnliche Tools',
  relatedSubtitle: 'Entdecken Sie weitere interaktive Entscheidungstrainer und Praxisleitfäden im globalen bastelar.com-Katalog.',
  relatedOpenLabel: 'Tool öffnen',
  relatedTools: [
    {
      name: 'KenKenCue',
      url: 'https://bastelar.com/g/kenkencue/',
      description: 'Interaktiver Zahlenlogik-Trainer mit Zeitrunden, gestuften Hinweisen und teilbaren WhatsApp-Duellen.',
    },
    {
      name: 'NegotiateCue',
      url: 'https://bastelar.com/g/negotiatecue/',
      description: 'Praxisnaher Verhandlungssimulator für Preisanker, strukturierte Zugeständnisse und tragfähige Abschlüsse.',
    },
    {
      name: 'PitchCue',
      url: 'https://bastelar.com/g/pitchcue/',
      description: 'Strukturierter B2B-Pitch- und Executive-Framing-Trainer mit direktem Feedback und Herausforderungs-Links.',
    },
  ],
  footerLinks: {
    catalog: 'bastelar.com Übersicht',
    privacy: 'Datenschutz',
    cookies: 'Cookies & Lokaler Speicher',
    legal: 'Impressum / Rechtliches',
    contact: 'Kontakt',
    about: 'Über uns',
  },
  trust: {
    ...EN_COMPLIANCE.trust,
    sectionTitle: 'Über bastelar.com, Datenschutz & Rechtliche Hinweise',
    aboutTitle: 'Über bastelar.com',
    privacyTitle: 'Datenschutzerklärung',
    privacyLinkLabel: 'Vollständige Datenschutzerklärung auf bastelar.com lesen',
    cookiesTitle: 'Cookies & Lokaler Speicher',
    legalTitle: 'Rechtliche Hinweise',
    contactTitle: 'Kontakt & Datenschutzrechte',
  },
};

const FR_COMPLIANCE: SiteComplianceCopy = {
  ...EN_COMPLIANCE,
  headerCatalogLabel: '← Tous les outils · bastelar.com',
  relatedHeading: 'Outils associés',
  relatedSubtitle: 'Découvrez d’autres simulateurs de décision et guides pratiques du catalogue bastelar.com.',
  relatedOpenLabel: 'Ouvrir l’outil',
  footerLinks: {
    catalog: 'Catalogue bastelar.com',
    privacy: 'Politique de confidentialité',
    cookies: 'Cookies & Stockage local',
    legal: 'Mentions légales',
    contact: 'Contact',
    about: 'À propos',
  },
};

const PT_COMPLIANCE: SiteComplianceCopy = {
  ...EN_COMPLIANCE,
  headerCatalogLabel: '← Catálogo · bastelar.com',
  relatedHeading: 'Ferramentas relacionadas',
  relatedSubtitle: 'Explore outros treinadores de decisão e guias práticos do catálogo global bastelar.com.',
  relatedOpenLabel: 'Abrir ferramenta',
  footerLinks: {
    catalog: 'Catálogo bastelar.com',
    privacy: 'Política de Privacidade',
    cookies: 'Cookies e Armazenamento Local',
    legal: 'Aviso Legal',
    contact: 'Contato',
    about: 'Sobre nós',
  },
};

export function getComplianceCopy(lang: LangCode): SiteComplianceCopy {
  switch (lang) {
    case 'es':
      return ES_COMPLIANCE;
    case 'de':
      return DE_COMPLIANCE;
    case 'fr':
      return FR_COMPLIANCE;
    case 'pt':
      return PT_COMPLIANCE;
    default:
      return EN_COMPLIANCE;
  }
}
