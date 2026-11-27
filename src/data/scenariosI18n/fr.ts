import { LocalizedScenario, ScenarioId } from '../../types/salescue';

export const SCENARIOS_FR: Record<ScenarioId, LocalizedScenario> = {
  s01: {
    title: 'Risque de Champion Unique',
    account: 'Plateforme Logistique B2B · 84 k$ ARR · Responsable Opérations',
    situation:
      'Votre sponsor aux Opérations adore le produit et promet une signature vendredi, mais vous n’avez encore jamais parlé au VP Opérations ni à la Finance qui valident le budget.',
    cuePrompt: 'Quelle décision stratégique sécurise l’affaire sans froisser votre champion ?',
    hint: 'Mettez votre champion en valeur en co-préparant un brief financier pour les décideurs.',
    options: [
      'Écrire directement au CFO sans prévenir le champion pour accélérer la validation.',
      'Proposer au champion de co-animer un point ROI de 20 minutes avec la Finance avant d’éditer le bon de commande.',
      'Envoyer le contrat final tout de suite pour qu’il le transmette à la signature.',
      'Accorder 15 % de remise valable jusqu’à vendredi pour créer une urgence interne.',
    ],
    impact: {
      trust: 'Renforce votre crédibilité exécutive tout en positionnant votre champion comme pilote interne.',
      margin: 'Évite les remises prématurées destinées à fabriquer une urgence artificielle.',
      progression: 'Révèle les vrais blocages budgétaires ou achats avant la fin du trimestre.',
      summary: 'Co-animer un point d’alignement multiplie vos appuis internes en toute transparence et réduit le risque de dérapage.',
    },
  },
  s02: {
    title: 'Affaire Hors-ICP à Faible Marge',
    account: 'Chaîne Retail Régionale · 32 k$ ARR · Intégration ERP Spécifique',
    situation:
      'Un prospect hors cœur de cible exige des intégrations ERP sur mesure et un support 24/7 au tarif d’entrée de gamme pour boucler votre objectif trimestriel.',
    cuePrompt: 'Quelle décision protège le mieux la rentabilité commerciale à long terme ?',
    hint: 'Comparez la marge brute et la charge technique face à un revenu annuel ponctuel.',
    options: [
      'Accepter le tarif de base et absorber les développements sur mesure pour atteindre le quota.',
      'Promettre les évolutions à l’oral maintenant et renégocier au renouvellement.',
      'Séparer la licence standard d’un forfait d’intégration cadré, ou disqualifier si l’économie ne tient pas.',
      'Aligner le tarif en retirant les engagements de SLA sans l’expliciter.',
    ],
    impact: {
      trust: 'Des règles tarifaires transparentes installent une relation d’égal à égal.',
      margin: 'Évite une marge négative et préserve les ressources techniques pour vos comptes cibles.',
      progression: 'Teste l’engagement réel du client à financer un périmètre spécifique.',
      summary: 'La discipline stratégique impose de facturer le sur-mesure ou de refuser un chiffre d’affaires destructeur de valeur.',
    },
  },
  s03: {
    title: 'Déloger un Fournisseur Historique',
    account: 'Groupe Industriel · 145 k$ ARR · Prestataire en Place depuis 4 Ans',
    situation:
      'L’acheteur admet que son outil actuel est lourd, mais répète que « changer ne vaut pas la perturbation opérationnelle aujourd’hui ».',
    cuePrompt: 'Comment orienter votre stratégie commerciale pour vaincre l’inertie ?',
    hint: 'Chiffrez le coût mesurable du maintien de l’outil actuel sur les 12 prochains mois.',
    options: [
      'Quantifier le Coût de l’Inaction annuel (saisie manuelle, reprises d’erreurs, retards) face à une bascule par étapes.',
      'Envoyer un tableau comparatif de 40 lignes détaillant chaque différence d’écran.',
      'Baisser votre prix annuel de 30 % sous l’offre de renouvellement du sortant.',
      'Avertir l’acheteur que son prestataire actuel prend du retard sur le marché.',
    ],
    impact: {
      trust: 'Une quantification rigoureuse vous place en conseiller business plutôt qu’en challenger agressif.',
      margin: 'Ancre l’échange sur les gains opérationnels plutôt que sur la guerre des prix.',
      progression: 'Crée un mandat financier interne capable de lever le frein au changement.',
      summary: 'Un acteur en place perd rarement sur une liste de fonctions, mais lorsque le Coût de l’Inaction dépasse l’effort de migration.',
    },
  },
  s04: {
    title: 'Filiale Réclamant le Tarif Groupe Isolément',
    account: 'Holding Pharmaceutique · Compte Mère 210 k$ · Filiale UE',
    situation:
      'Une filiale régionale demande un petit contrat autonome au tarif grands comptes de la maison mère, en contournant les achats centraux.',
    cuePrompt: 'Quelle posture préserve les conditions économiques du groupe ?',
    hint: 'Protégez la grille tarifaire globale tout en offrant une passerelle de consolidation claire.',
    options: [
      'Accorder le tarif global pour 20 licences afin de signer vite localement.',
      'Refuser toute offre tant que le siège n’a pas signé un avenant mondial.',
      'Signer une lettre parallèle avec remise officieuse valable six mois.',
      'Proposer le tarif régional standard avec un crédit documenté en cas d’intégration au contrat groupe.',
    ],
    impact: {
      trust: 'Respecte la gouvernance achats de la maison mère et pose des règles stables.',
      margin: 'Empêche la dérive de votre grille lors des futurs renouvellements globaux.',
      progression: 'Permet à la filiale de démarrer vite tout en encourageant la consolidation.',
      summary: 'Un crédit de consolidation encadré protège l’intégrité tarifaire sans bloquer l’adoption locale.',
    },
  },
  s05: {
    title: 'Gel Budgétaire Décidé par le CFO',
    account: 'Scale-Up FinTech · 190 k$ ARR · Validation Exécutive Finale',
    situation:
      'Deux semaines avant la signature, le CFO gèle toutes les dépenses logicielles sauf les projets à retour net de trésorerie sous deux trimestres.',
    cuePrompt: 'Quelle stratégie exécutive maintient le financement du projet ?',
    hint: 'Transformez la dépense nette perçue en économie de trésorerie ou rationalisation d’outils.',
    options: [
      'Offrir 6 mois gratuits pour reporter la facturation à l’exercice suivant.',
      'Co-rédiger une note CFO d’une page démontrant la consolidation d’outils et un retour net en 5 mois.',
      'Demander au champion de faire pression sur le CEO pour contourner le CFO.',
      'Découper le contrat en trois petites factures sous le seuil de validation CFO.',
    ],
    impact: {
      trust: 'Parler allocation de capital avec le CFO crédibilise votre démarche.',
      margin: 'Préserve la valeur contractuelle sans offrir six mois de service gratuit.',
      progression: 'Transforme le gel budgétaire en dérogation prioritaire chiffrée.',
      summary: 'Les gels stoppent les outils secondaires et accélèrent les projets autofinancés à court horizon.',
    },
  },
  s06: {
    title: 'Conflit de Canal sur un Appel d’Offres',
    account: 'Service Public Énergie · 260 k$ · Partenaire Intégrateur Enregistré',
    situation:
      'Un intégrateur a enregistré cette affaire il y a trois mois, mais le client contacte votre équipe directe pour « éviter la marge du partenaire ».',
    cuePrompt: 'Quelle décision protège durablement vos revenus partenaires ?',
    hint: 'Sacrifier la confiance d’un partenaire pour une vente directe détruit votre effet de levier.',
    options: [
      'Coter en direct immédiatement pour sécuriser la vente et écarter le partenaire.',
      'Accorder une remise directe confidentielle en affirmant au partenaire que l’affaire est perdue.',
      'Respecter l’enregistrement partenaire, clarifier sa valeur de déploiement et structurer un co-sell.',
      'Exiger que le partenaire renonce à toute sa marge pour satisfaire le client.',
    ],
    impact: {
      trust: 'Prouve une éthique irréprochable auprès de l’écosystème et des grands comptes.',
      margin: 'Sépare clairement la licence logicielle de la prestation d’intégration.',
      progression: 'Conserve l’expertise de déploiement indispensable à la réussite du projet.',
      summary: 'Protéger vos partenaires enregistrés sécurise le pipeline récurrent et évite des conflits destructeurs.',
    },
  },
  s07: {
    title: 'Accroche Sortante Basée sur un Signal',
    account: 'Marketplace E-Commerce · Série C · VP Supply Chain',
    situation:
      'La cible vient d’annoncer deux nouveaux centres logistiques en Europe. Vous disposez d’une courte fenêtre de prospection auprès du VP Supply Chain.',
    cuePrompt: 'Quelle approche décroche un vrai entretien de découverte ?',
    hint: 'Reliez l’événement public concret à un risque opérationnel précis.',
    options: [
      'Relier les deux nouveaux hubs européens au risque de rupture et demander comment ils réconcilient les stocks.',
      'Envoyer une présentation de quatre paragraphes avec trois brochures PDF.',
      'Demander 15 minutes « pour découvrir vos priorités supply chain du trimestre ».',
      'Proposer d’emblée 20 % de remise limitée pour les entreprises en croissance.',
    ],
    impact: {
      trust: 'Une recherche ciblée démontre une posture exécutive dès la première phrase.',
      margin: 'Place la discussion sur la maîtrise du risque et non sur une remise.',
      progression: 'Suscite la curiosité et obtient un échange qualifié.',
      summary: 'Une prospection efficace connecte un fait d’actualité vérifié à une question métier à fort enjeu.',
    },
  },
  s08: {
    title: 'Demande Prématurée de Démo',
    account: 'Plateforme RH SaaS · 48 k$ Potentiel · Lead Entrant',
    situation:
      'Cinq minutes après le début de l’appel, l’acheteur lance : « On manque de temps, pouvez-vous partager votre écran et montrer le tableau de bord ? ».',
    cuePrompt: 'Quelle réponse garde la maîtrise de la découverte sans braquer ?',
    hint: 'Acceptez le partage rapide tout en demandant 3 minutes de cadrage ciblé.',
    options: [
      'Lancer immédiatement une démonstration générique de 35 minutes.',
      'Refuser de montrer l’écran avant d’avoir complété 15 questions de qualification.',
      'Demander leur budget maximal avant de partager votre écran.',
      'Confirmer la démo en direct dans 3 minutes après deux questions pour cibler exactement leur workflow.',
    ],
    impact: {
      trust: 'Respecte le temps de l’acheteur tout en gardant une posture consultative.',
      margin: 'Évite les démos catalogue qui banalisent votre solution.',
      progression: 'Identifie le vrai irritant afin que la démonstration frappe juste.',
      summary: 'Un bref cadrage « donnant-donnant » transforme une demande pressée en découverte pertinente.',
    },
  },
  s09: {
    title: 'Critères d’Appel d’Offres Orientés par un Rival',
    account: 'Assureur · 110 k$ ARR · Consultation Concurrentielle',
    situation:
      'En découverte, vous repérez dans leur grille une exigence très spécifique reprenant presque mot pour mot le discours propriétaire d’un concurrent.',
    cuePrompt: 'Comment explorer et rééquilibrer les vrais critères de choix ?',
    hint: 'Questionnez l’incident métier à l’origine du critère plutôt que d’attaquer le rival.',
    options: [
      'Faire remarquer que ce point vient clairement du concurrent et le qualifier de biaisé.',
      'Demander quel risque opérationnel rend ce point critique et quel résultat concret est attendu.',
      'Promettre d’ajouter cette fonctionnalité exacte sous 60 jours.',
      'Ignorer ce critère et recentrer uniquement sur vos propres points forts.',
    ],
    impact: {
      trust: 'Une curiosité neutre révèle si le besoin est réel sans mettre le client sur la défensive.',
      margin: 'Évite de promettre des développements spécifiques coûteux pour cocher une case.',
      progression: 'Permet de recentrer l’évaluation sur des résultats métier mesurables.',
      summary: 'Explorer le « pourquoi » d’un critère emprunté dévoile les grilles copiées et rouvre le jeu concurrentiel.',
    },
  },
  s10: {
    title: 'Relancer un Prospect Devenu Silencieux',
    account: 'Réseau de Cliniques HealthTech · 62 k$ ARR · 3 Semaines de Silence',
    situation:
      'Après un premier appel prometteur, la Direction des Opérations n’a pas répondu à deux relances en trois semaines.',
    cuePrompt: 'Quelle tactique obtient une réponse honnête sur le statut du projet ?',
    hint: 'Apportez un éclairage utile lié à leur objectif initial tout en rendant un « pas maintenant » acceptable.',
    options: [
      'Envoyer un simple « Je remonte ce mail en haut de votre boîte ».',
      'Proposer une remise temporaire valable jusqu’à vendredi pour mettre la pression.',
      'Partager un repère concret sur leur goulot d’admission patient et demander si les priorités ont bougé.',
      'Contacter directement le CEO pour signaler l’absence de réponse de son équipe.',
    ],
    impact: {
      trust: 'Une relance utile et sans pression préserve la relation et favorise la franchise.',
      margin: 'Évite d’offrir des rabais injustifiés à des contacts silencieux.',
      progression: 'Clarifie si l’affaire est active, reportée ou abandonnée pour assainir le pipeline.',
      summary: 'Une valeur ciblée associée à la permission de clore la boucle surpasse les relances passives.',
    },
  },
  s11: {
    title: 'Tensions Politiques Inter-Départements',
    account: 'Télécom Enterprise · 320 k$ ARR · IT face aux Opérations Commerciales',
    situation:
      'Les Opérations veulent une analytique rapide, tandis que la DSI préfère construire en interne et freine discrètement votre projet.',
    cuePrompt: 'Comment diagnostiquer et résoudre ce désalignement en découverte ?',
    hint: 'Recueillez séparément les critères de risque de la DSI avant de réunir les deux équipes.',
    options: [
      'Auditer les enjeux de gouvernance avec la DSI puis aligner les deux équipes sur une charte de succès partagée.',
      'Prendre parti pour les Opérations et leur demander d’imposer le choix à la DSI.',
      'Envoyer un dossier d’architecture technique à la DSI sans comprendre ses priorités.',
      'Réduire fortement le périmètre pour tenter de contourner la DSI.',
    ],
    impact: {
      trust: 'Écouter les contraintes de sécurité transforme un frein en co-architecte.',
      margin: 'Évite les blocages en plein déploiement et protège le périmètre enterprise.',
      progression: 'Établit les critères unifiés indispensables à la validation finale.',
      summary: 'Les grands projets échouent entre les silos ; un alignement précoce neutralise les vetos discrets.',
    },
  },
  s12: {
    title: 'Obtenir l’Accès au Décideur Économique',
    account: 'Transporteur Global · 240 k$ ARR · Directeur Logistique',
    situation:
      'Le Directeur gère seul tous les échanges et freine la rencontre avec le CCO : « Je lui présenterai votre offre dès que les prix seront figés ».',
    cuePrompt: 'Quelle tactique ouvre la porte du décideur économique ?',
    hint: 'Présentez l’échange exécutif comme une validation conjointe d’hypothèses, pas un contrôle de votre contact.',
    options: [
      'Exiger un entretien avec le CCO comme condition préalable à toute tarification.',
      'Contacter le CCO directement sur LinkedIn sans avertir le Directeur.',
      'Envoyer une grille tarifaire PDF en espérant qu’elle soit bien défendue en interne.',
      'Proposer un bref atelier exécutif de 15 minutes où le Directeur porte le récit stratégique à vos côtés.',
    ],
    impact: {
      trust: 'Valorise votre champion face au CCO et renforce sa crédibilité interne.',
      margin: 'Valide la valeur économique avant d’ancrer les conditions financières.',
      progression: 'Obtient un parrainage exécutif tout en gardant la loyauté du champion.',
      summary: 'Un champion ouvre les portes directionnelles lorsque la réunion renforce sa posture interne.',
    },
  },
  s13: {
    title: 'Objection : « Vous Êtes 20 % Plus Chers »',
    account: 'SaaS Mid-Market · 54 k$ ARR · Head of Revenue Ops',
    situation:
      'L’acheteur préfère votre solution mais objecte : « Votre devis annuel est 20 % plus élevé que le Concurrent B ; donnez-nous une raison de ne pas prendre le moins cher ».',
    cuePrompt: 'Comment répondre en défendant votre prix et votre marge ?',
    hint: 'Isolez ce que ces 20 % achètent concrètement en maîtrise du risque, rapidité ou revenu net.',
    options: [
      'Couper la poire en deux immédiatement avec 10 % de remise.',
      'Critiquer le Concurrent B comme un outil bas de gamme peu fiable.',
      'Reconnaître l’écart, isoler les postes clés de coût global et chiffrer le gain net différentiel.',
      'Ajouter des heures de conseil gratuites sans limite pour compenser l’écart.',
    ],
    impact: {
      trust: 'Une démonstration chiffrée calme équipe votre contact pour convaincre son comité.',
      margin: 'Préserve la grille officielle et évite les concessions réflexes.',
      progression: 'Déplace la décision du prix facial vers le rendement ajusté du risque.',
      summary: 'On ne défend pas un prix avec des adjectifs, mais en chiffrant le coût réel de l’option low-cost.',
    },
  },
  s14: {
    title: 'L’Esquive « Envoyez-moi la Proposition »',
    account: 'Distributeur Industriel · 68 k$ ARR · Responsable Achats',
    situation:
      'En fin d’appel court, le prospect conclut : « Très bien, envoyez-moi une proposition formelle par e-mail et nous l’étudierons la semaine prochaine ».',
    cuePrompt: 'Quelle réponse évite que votre offre disparaisse sans suite ?',
    hint: 'Liez l’envoi de la proposition à un créneau de revue de 15 minutes et à des critères validés.',
    options: [
      'Répondre « Parfait, je vous l’envoie ce soir ! » et relancer la semaine suivante.',
      'Valider les deux critères de choix prioritaires et caler un point de revue de 15 minutes avant l’envoi.',
      'Envoyer une simple fourchette par message à la place d’une proposition.',
      'Refuser tout document écrit sans signature préalable d’un NDA.',
    ],
    impact: {
      trust: 'Montre du professionnalisme et évite des hypothèses erronées dans l’offre.',
      margin: 'Évite d’envoyer des prix hors contexte livrés à une comparaison sèche.',
      progression: 'Fixe un jalon daté à l’agenda au lieu d’attendre passivement.',
      summary: 'Une proposition sans réunion de revue planifiée ni critères partagés reste rarement lue comme prévu.',
    },
  },
  s15: {
    title: 'Objection : « Nous l’Avons Développé en Interne »',
    account: 'Courtier Financier · 135 k$ ARR · VP Engineering',
    situation:
      'Le VP Engineering objecte : « Nos équipes ont déjà codé des scripts internes couvrant 70 % du besoin ; pourquoi payer un éditeur externe ? ».',
    cuePrompt: 'Comment traiter constructivement l’arbitrage faire vs acheter ?',
    hint: 'Saluez leur travail interne tout en chiffrant le coût de maintenance continue et d’opportunité.',
    options: [
      'Valoriser l’existant interne puis chiffrer les heures de maintenance et le coût d’opportunité des 30 % restants.',
      'Pointer les failles techniques et la dette des développements maison.',
      'Brader la licence de 40 % pour concurrencer le coût apparent des serveurs.',
      'Leur donner raison et proposer de rappeler si leurs scripts tombent en panne.',
    ],
    impact: {
      trust: 'Respecter la fierté technique évite un blocage défensif.',
      margin: 'Replace la licence face au coût réel de développeurs seniors mobilisés sur des tâches annexes.',
      progression: 'Ouvre une comparaison rationnelle entre maintenance interne et cœur de métier.',
      summary: 'Un outil maison paraît gratuit en licence mais coûte cher en capacité d’ingénierie.',
    },
  },
  s16: {
    title: 'Crainte du Risque de Migration',
    account: 'Groupe Santé Multi-Sites · 115 k$ ARR · Direction des Opérations',
    situation:
      'Le client valide la pertinence fonctionnelle mais hésite : « Nos équipes sont saturées ce trimestre ; une migration risquerait de perturber le quotidien ».',
    cuePrompt: 'Quelle tactique lève l’inquiétude de déploiement sans brader le prix ?',
    hint: 'Réduisez le risque opérationnel par un pilote progressif et des jalons d’accompagnement.',
    options: [
      'Accorder 25 % de remise pour compenser leur charge de travail interne.',
      'Garantir que la migration « est sans effort et prend un après-midi » sans détail.',
      'Proposer de reporter tout le projet à l’année prochaine.',
      'Déployer un pilote progressif sans coupure sur un site avec jalons dédiés et critères de sortie clairs.',
    ],
    impact: {
      trust: 'Des garanties concrètes prouvent votre engagement au-delà de la signature.',
      margin: 'Répond à une objection opérationnelle par la méthode et non par la remise.',
      progression: 'Réduit le risque perçu pour démarrer sereinement dès ce trimestre.',
      summary: 'Les freins opérationnels cèdent devant la preuve méthodologique, pas devant les rabais.',
    },
  },
  s17: {
    title: 'Les Achats Imposent Trois Devis au Moindre TCO',
    account: 'Équipementier Automobile · 290 k$ ARR · Achats Stratégiques',
    situation:
      'Les Achats interviennent tardivement : « La règle impose trois devis et l’attribution se fait au coût total de possession le plus bas ».',
    cuePrompt: 'Comment négocier avec les Achats sans subir une enchère inversée ?',
    hint: 'Enrichissez la définition du TCO avec des variables mesurables de risque et de délai.',
    options: [
      'Casser votre tarif sous le concurrent le moins cher en espérant vous rattraper plus tard.',
      'Fournir un modèle TCO transparent intégrant délai de mise en œuvre, évitement d’erreurs et SLA avec le tarif.',
      'Refuser de répondre aux procédures formalisées des Achats.',
      'Contourner les Achats et demander au VP de signer sans bon de commande.',
    ],
    impact: {
      trust: 'Adopter la grammaire TCO des Achats assoit votre crédibilité.',
      margin: 'Protège le prix unitaire en élargissant la comparaison à la valeur globale.',
      progression: 'Donne aux Achats des preuves objectives pour retenir le partenaire le plus solide.',
      summary: 'On convainc les Achats en aidant à définir toutes les composantes réelles du TCO, pas en s’alignant sur le bas.',
    },
  },
  s18: {
    title: 'Goulot Sécurité et Juridique en Fin de Trimestre',
    account: 'Énergéticien Régulé · 225 k$ ARR · CISO & Direction Juridique',
    situation:
      'Votre sponsor veut démarrer le mois prochain, mais prévient : « La sécurité et le juridique mettent généralement 8 semaines à valider un nouveau SaaS ».',
    cuePrompt: 'Quelle tactique compresse le cycle de conformité ?',
    hint: 'Lancez l’analyse sécurité et DPA en parallèle du cadrage commercial avec des preuves prêtes.',
    options: [
      'Attendre que le prix soit figé à 100 % avant d’impliquer Sécurité et Juridique.',
      'Demander au sponsor de faire pression pour éviter la revue sécurité standard.',
      'Transmettre tout de suite le pack SOC 2/ISO et le DPA standard pour instruire la conformité en parallèle.',
      'Promettre une forte remise si le juridique signe sous 5 jours.',
    ],
    impact: {
      trust: 'La disponibilité immédiate des preuves de conformité rassure CISO et juristes.',
      margin: 'Évite les rabais de dernière minute provoqués par des retards prévisibles.',
      progression: 'Supprime les files séquentielles en menant juridique et commercial de front.',
      summary: 'Paralléliser Sécurité et Juridique dès le début évite un blocage de 8 semaines à l’arrivée.',
    },
  },
  s19: {
    title: 'Concession Structurée Donnant-Donnant',
    account: 'Réseau d’Agences Média · 78 k$ ARR · Appel Final de Conclusion',
    situation:
      'Juste avant de signer, l’acheteur demande : « Pouvez-vous baisser la première année de 12 % pour entrer dans le budget de ce trimestre ? ».',
    cuePrompt: 'Quelle tactique protège la marge et instaure la réciprocité ?',
    hint: 'Ne cédez jamais sans contrepartie : échangez un geste limité contre un engagement ferme.',
    options: [
      'Échanger un ajustement limité de 6 % contre un engagement de 24 mois avec paiement annuel anticipé.',
      'Accepter la baisse de 12 % immédiatement pour signer aujourd’hui.',
      'Répondre « Aucune remise possible » et raccrocher.',
      'Baisser de 12 % tout en dégradant discrètement les délais de support.',
    ],
    impact: {
      trust: 'La réciprocité claire témoigne d’une tarification sérieuse et équitable.',
      margin: 'Améliore la trésorerie et la valeur à terme tout en divisant l’effort par deux.',
      progression: 'Débloque la signature sur des bases saines et équilibrées.',
      summary: 'Chaque concession doit acheter une contrepartie mesurable : durée, paiement anticipé ou volume.',
    },
  },
  s20: {
    title: 'Transformer un « Oui » Verbal en Plan Mutuel',
    account: 'Enseigne Retail Tech · 92 k$ ARR · VP Digital',
    situation:
      'Le VP annonce avec enthousiasme : « Nous vous avons choisis ! Envoyez le dossier, nous visons une mise en ligne le mois prochain ».',
    cuePrompt: 'Quelle discipline de closing empêche le glissement après un oui verbal ?',
    hint: 'Planifiez à rebours depuis la date cible avec responsables et jalons précis.',
    options: [
      'Fêter l’accord, envoyer le contrat par mail et relancer deux semaines plus tard.',
      'Offrir un bonus si le PDF revient signé sous 24 heures.',
      'Prévenir que les équipes de déploiement seront complètes s’ils ne signent pas ce soir.',
      'Co-construire un Plan d’Action Mutuel daté à rebours couvrant Juridique, IT et Finance.',
    ],
    impact: {
      trust: 'Prouve une rigueur d’exécution tournée vers la réussite du lancement client.',
      margin: 'Évite les pressions artificielles qui fragilisent la relation.',
      progression: 'Identifie immédiatement les validations cachées tant que l’élan est fort.',
      summary: 'Un « oui » verbal n’est qu’une étape ; un Plan d’Action Mutuel daté sécurise la signature réelle.',
    },
  },
  s21: {
    title: 'Ultimatum à -25 % en Fin de Trimestre',
    account: 'Logisticien Enterprise · 180 k$ ARR · Négociation Achats',
    situation:
      'Le 28 du trimestre, les Achats écrivent : « Notre VP signe demain uniquement avec -25 % sur l’annuel. Sinon, on reporte au trimestre suivant ».',
    cuePrompt: 'Comment défendre l’ACV face à une pression calendaire artificielle ?',
    hint: 'Tenez le prix unitaire et adaptez le périmètre initial ou la montée en charge si le plafond est réel.',
    options: [
      'Accepter -25 % tout de suite pour enregistrer la vente avant le 30 à minuit.',
      'Maintenir le prix unitaire et proposer une montée en charge progressive des licences adaptée au plafond actuel.',
      'Répondre sèchement en dénonçant une négociation déloyale.',
      'Accorder -25 % la première année en doublant discrètement la hausse au renouvellement.',
    ],
    impact: {
      trust: 'Une fermeté calme confirme la crédibilité de vos tarifs et évite les jeux d’ultimatum.',
      margin: 'Préserve la valeur unitaire pour toutes les extensions futures.',
      progression: 'Offre une issue réaliste sous contrainte budgétaire sans brader le produit.',
      summary: 'Face à un plafond réel, ajustez le périmètre ou le calendrier, jamais votre tarif unitaire.',
    },
  },
  s22: {
    title: 'Dérive de Périmètre dans les Redlines',
    account: 'SaaS Enterprise · 150 k$ ARR · Relecture Contractuelle Finale',
    situation:
      'Dans les dernières annotations juridiques, le client ajoute deux modules analytiques sur mesure et des ateliers supplémentaires sans surcoût.',
    cuePrompt: 'Comment protéger périmètre et marge sans bloquer la signature ?',
    hint: 'Laissez le contrat principal avancer et isolez les ajouts dans une Phase 2 tarifée.',
    options: [
      'Signer les ajouts tels quels pour ne pas retarder le trimestre.',
      'Renvoyer tout le contrat au point de départ et geler le juridique.',
      'Confirmer le socle initial au tarif convenu et isoler les nouveaux modules dans un avenant optionnel Phase 2.',
      'Laisser les termes flous pour rediscuter du périmètre après signature.',
    ],
    impact: {
      trust: 'La clarté avant signature évite des litiges tendus en phase de déploiement.',
      margin: 'Stoppe l’érosion silencieuse liée à des prestations non facturées.',
      progression: 'Maintient la date de signature principale tout en préparant une extension propre.',
      summary: 'Isoler les demandes tardives en Phase 2 préserve la vitesse de signature et la marge.',
    },
  },
  s23: {
    title: 'Changement de Sponsor Exécutif à la Dernière Heure',
    account: 'Groupe Financier · 310 k$ ARR · Arrivée d’un Nouveau COO',
    situation:
      'Alors que les contrats partent à la signature, un nouveau COO suspend tous les engagements fournisseurs pendant 30 jours pour audit stratégique.',
    cuePrompt: 'Quel geste de closing rallie rapidement le nouveau dirigeant ?',
    hint: 'Fournissez une note exécutive reliant vos KPI validés aux priorités à 90 jours du COO.',
    options: [
      'Rédiger avec le champion un mémo d’impact d’une page reliant vos KPI validés à une priorité 90 jours du COO.',
      'Rappeler aux Achats que l’offre expire vendredi malgré l’arrivée du COO.',
      'Baisser le prix de 20 % pour apparaître comme une économie immédiate.',
      'Attendre passivement 30 jours la fin de l’audit interne.',
    ],
    impact: {
      trust: 'Respecte le mandat du nouveau dirigeant tout en armant votre champion.',
      margin: 'Défend les conditions négociées par la preuve stratégique.',
      progression: 'Transforme un gel générique en validation prioritaire.',
      summary: 'Un nouveau dirigeant coupe les projets hérités sans contexte et valide ceux alignés sur ses priorités.',
    },
  },
  s24: {
    title: 'Montée en Charge Enterprise à Tarif Protégé',
    account: 'Marque Mondiale Grand Public · 420 k$ Potentiel · Engagement 3 Ans',
    situation:
      'L’acheteur demande le tarif grand volume dès le jour 1 alors qu’il ne déploiera que 25 % des sièges l’an 1 avant d’atteindre 100 % l’an 2.',
    cuePrompt: 'Quelle structure aligne déploiement progressif et marge pluriannuelle ?',
    hint: 'Conditionnez le tarif volume à un calendrier contractuel de paliers garantis.',
    options: [
      'Accorder le tarif 100 % dès l’an 1 sans aucun engagement d’extension.',
      'Refuser tout phasage et exiger la facturation complète dès le démarrage.',
      'Accepter un petit volume l’an 1 contre une promesse orale d’extension.',
      'Structurer un échéancier contractuel sur 3 ans avec paliers de déploiement et tarifs bloqués par tranche.',
    ],
    impact: {
      trust: 'Aligne la facturation sur le rythme réel de déploiement du client.',
      margin: 'Garantit la croissance pluriannuelle de l’ARR en échange du palier tarifaire.',
      progression: 'Supprime le frein de sur-achat initial tout en sécurisant l’engagement.',
      summary: 'Une montée en charge contractuelle échange une visibilité réelle de volume contre la protection des prix.',
    },
  },
};
