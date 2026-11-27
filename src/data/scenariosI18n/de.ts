import { LocalizedScenario, ScenarioId } from '../../types/salescue';

export const SCENARIOS_DE: Record<ScenarioId, LocalizedScenario> = {
  s01: {
    title: 'Single-Thread-Champion-Risiko',
    account: 'B2B-Logistikplattform · 84 Tsd. $ ARR · Operations Manager',
    situation:
      'Ihr Operations-Manager-Sponsor liebt das Produkt und verspricht eine Unterschrift bis Freitag, doch Sie haben noch nie mit dem VP Operations oder dem Finanzchef gesprochen.',
    cuePrompt: 'Welcher strategische Schritt sichert den Abschluss, ohne Ihren Champion zu brüskieren?',
    hint: 'Stärken Sie Ihren Champion, indem Sie gemeinsam ein kurzes ROI-Briefing für Finanzen vorbereiten.',
    options: [
      'Dem CFO direkt ohne Wissen des Champions schreiben, um die Freigabe zu beschleunigen.',
      'Dem Champion vorschlagen, vor dem Bestellformular gemeinsam ein 20-minütiges ROI-Meeting mit Finanzen zu halten.',
      'Sofort den finalen Vertrag senden, damit der Champion ihn weiterleiten kann.',
      'Einen 15-%-Frühbucherrabatt bis Freitag anbieten, um künstliche Dringlichkeit zu erzeugen.',
    ],
    impact: {
      trust: 'Schafft Glaubwürdigkeit auf Führungsebene und stärkt die Rolle Ihres Champions intern.',
      margin: 'Vermeidet voreilige Rabatte zur Erzeugung künstlicher Eile.',
      progression: 'Deckt reale Budget- oder Einkaufsblockaden frühzeitig auf.',
      summary: 'Ein gemeinsames Executive-Briefing verankert den Deal transparent auf mehreren Ebenen.',
    },
  },
  s02: {
    title: 'Margenschwacher Non-ICP-Sonderwunsch',
    account: 'Regionale Einzelhandelskette · 32 Tsd. $ ARR · Individuelle ERP-Anbindung',
    situation:
      'Ein Interessent außerhalb Ihres Zielprofils verlangt komplexe ERP-Sonderanbindungen plus 24/7-Support zum Basispreis, um Ihr Quartalsziel zu retten.',
    cuePrompt: 'Welche kommerzielle Strategieentscheidung schützt die Wirtschaftlichkeit am besten?',
    hint: 'Vergleichen Sie langfristige Bruttomarge und Entwicklungsaufwand mit einmaligem Umsatz.',
    options: [
      'Basispreis akzeptieren und die Sonderentwicklung intern abfedern, um die Monatsquote zu erfüllen.',
      'Sonderfunktionen mündlich zusagen und Preise bei der Verlängerung nachverhandeln.',
      'Standardlizenz sauber von kalkulierter Implementierungsgebühr trennen oder bei negativer Ökonomie absagen.',
      'Budget durch stillschweigendes Streichen von SLA-Schutz zusagen.',
    ],
    impact: {
      trust: 'Klare Preisgrenzen schaffen professionelle Verbindlichkeit ab Tag eins.',
      margin: 'Verhindert negative Deckungsbeiträge und schützt Entwicklerkapazität.',
      progression: 'Prüft die echte Zahlungsbereitschaft für individuellen Projektumfang.',
      summary: 'Strategische Disziplin bedeutet, Sonderaufwand transparent zu bepreisen oder unrentables Geschäft abzulehnen.',
    },
  },
  s03: {
    title: 'Etablierten Bestandsanbieter Ablösen',
    account: 'Industriegruppe · 145 Tsd. $ ARR · 4 Jahre Altanbieter',
    situation:
      'Der Einkäufer gibt zu, dass das alte System träge ist, meint jedoch: „Ein Wechsel lohnt den operativen Aufwand derzeit nicht.“',
    cuePrompt: 'Wie richten Sie Ihre Strategie aus, um die Status-quo-Trägheit zu überwinden?',
    hint: 'Beziffern Sie die messbaren Kosten des Weiterbetriebs über die nächsten 12 Monate.',
    options: [
      'Jährliche Kosten des Nichtstuns (manuelle Arbeit, Nacharbeit, Berichtsverzug) einer stufenweisen Umstellung gegenüberstellen.',
      'Eine 40-zeilige Funktionsmatrix mit jedem Oberflächendetail versenden.',
      'Den Jahrespreis um 30 % unter das Verlängerungsangebot des Altanbieters senken.',
      'Den Käufer warnen, sein aktueller Anbieter falle technologisch zurück.',
    ],
    impact: {
      trust: 'Sachliche Quantifizierung positioniert Sie als Berater statt als aggressiven Herausforderer.',
      margin: 'Hält das Gespräch auf operativem Nutzen statt auf Preiskampf.',
      progression: 'Schafft ein internes Finanzmandat zur Überwindung der Wechselscheu.',
      summary: 'Bestandsanbieter verlieren selten an Feature-Listen, sondern wenn die Kosten des Nichtstuns den Wechselaufwand übersteigen.',
    },
  },
  s04: {
    title: 'Tochtergesellschaft Fordert Konzernrabatt',
    account: 'Globaler Pharmakonzern · 210 Tsd. $ Mutterkonto · EU-Tochter',
    situation:
      'Eine Landesgesellschaft verlangt einen kleinen Einzelvertrag zum weltweiten Konzerntarif der Mutter und umgeht dabei den zentralen Einkauf.',
    cuePrompt: 'Welche Haltung schützt die globale Kontostruktur?',
    hint: 'Schützen Sie die Konzernpreisliste und bieten Sie einen klaren Pfad zur Bündelung an.',
    options: [
      'Den globalen Konzerntarif für 20 Lizenzen gewähren, um schnell lokal abzuschließen.',
      'Jedes Angebot verweigern, bis die Konzernzentrale einen Nachtrag unterschreibt.',
      'Eine inoffizielle Nebenabrede mit sechsmonatigem Rabatt aufsetzen.',
      'Regulären Regionaltarif anbieten, kombiniert mit einer dokumentierten Gutschrift bei Einbindung in den Rahmenvertrag.',
    ],
    impact: {
      trust: 'Respektiert die Einkaufsgovernance der Konzernmutter.',
      margin: 'Verhindert Preisverfall bei künftigen globalen Vertragsverlängerungen.',
      progression: 'Ermöglicht schnellen Regionalstart mit Anreiz zur Bündelung.',
      summary: 'Eine dokumentierte Konsolidierungsgutschrift wahrt Preisintegrität ohne lokalen Stillstand.',
    },
  },
  s05: {
    title: 'Ausgabenstopp durch den CFO',
    account: 'FinTech-Scale-up · 190 Tsd. $ ARR · Späte Managementprüfung',
    situation:
      'Zwei Wochen vor Unterschrift verhängt der CFO einen Software-Ausgabenstopp, sofern sich Projekte nicht innerhalb von zwei Quartalen netto amortisieren.',
    cuePrompt: 'Welche Executive-Strategie hält die Finanzierung aufrecht?',
    hint: 'Rahmen Sie das Projekt von Neuausgabe auf Werkzeugkonsolidierung und Liquiditätseinsparung um.',
    options: [
      'Sechs Gratismonate anbieten, um die Rechnung ins nächste Geschäftsjahr zu verschieben.',
      'Mit dem Champion ein einseitiges CFO-Memo verfassen, das Tool-Konsolidierung und 5-Monats-Amortisation belegt.',
      'Den Champion bitten, beim CEO Druck gegen den CFO zu machen.',
      'Den Vertrag in drei Kleinrechnungen unterhalb der CFO-Freigabegrenze aufteilen.',
    ],
    impact: {
      trust: 'Kapitalallokation in CFO-Sprache sichert Unterstützung auf Vorstandsebene.',
      margin: 'Erhält den vollen Vertragswert ohne verschenkte Laufzeit.',
      progression: 'Macht aus dem Stopp-Filter eine priorisierte Ausnahme mit klaren Zahlen.',
      summary: 'Ausgabenstopps streichen verzichtbare Tools und beschleunigen Initiativen, die sich kurzfristig selbst finanzieren.',
    },
  },
  s06: {
    title: 'Kanalkonflikt bei Enterprise-Ausschreibung',
    account: 'Energieversorger · 260 Tsd. $ Deal · Registrierter SI-Partner',
    situation:
      'Ein Systemintegrator hat die Chance vor drei Monaten registriert, doch der Endkunde bittet Ihr Direktteam um ein Direktangebot ohne Partnermarge.',
    cuePrompt: 'Welche Maßnahme schützt den langfristigen Partnerumsatz?',
    hint: 'Kurzfristige Direktgewinne auf Kosten von Partnervertrauen zerstören Ihre Pipeline-Hebel.',
    options: [
      'Sofort direkt anbieten, um das Geschäft zu sichern, und den Partner ausklammern.',
      'Dem Kunden einen verdeckten Direktrabatt geben und dem Partner einen Projektstopp melden.',
      'Partnerregistrierung wahren, Implementierungsnutzen transparent darlegen und ein sauberes Co-Sell strukturieren.',
      'Vom Partner verlangen, komplett auf seine Marge zu verzichten.',
    ],
    impact: {
      trust: 'Zeigt verlässliche Partnerintegrität gegenüber Ökosystem und Großkunden.',
      margin: 'Trennt Softwarelizenz und Integrationsleistung sauber.',
      progression: 'Sichert das Einführungswissen des Partners für ein erfolgreiches Go-live.',
      summary: 'Der Schutz registrierter Partner bewahrt wiederholbares Kanalwachstum und verhindert Konflikte.',
    },
  },
  s07: {
    title: 'Signalbasierte Kaltakquise-Eröffnung',
    account: 'E-Commerce-Marktplatz · Serie-C-Expansion · VP Supply Chain',
    situation:
      'Das Zielunternehmen hat zwei neue Logistikzentren in Europa angekündigt. Sie haben ein kurzes Kontaktfenster zum VP Supply Chain.',
    cuePrompt: 'Welcher Gesprächseinstieg führt zu einem Discovery-Termin?',
    hint: 'Verknüpfen Sie das öffentliche Ereignis mit einem konkreten operativen Engpass.',
    options: [
      'Die beiden neuen EU-Hubs mit Bestandsrisiken verknüpfen und fragen, wie regionale Bestände abgeglichen werden.',
      'Eine vierseitige Firmenvorstellung samt drei Produktbroschüren senden.',
      'Um 15 Minuten bitten, „um Ihre Supply-Chain-Prioritäten kennenzulernen“.',
      'Mit einem zeitlich begrenzten 20-%-Einführungsrabatt eröffnen.',
    ],
    impact: {
      trust: 'Präzise Recherche signalisiert Managementreife ab dem ersten Satz.',
      margin: 'Verankert das Gespräch auf Risikosenkung statt Rabatt.',
      progression: 'Weckt fachliches Interesse und führt zu einem qualifizierten Erstgespräch.',
      summary: 'Treffsichere Akquise verbindet ein belegbares Unternehmenssignal mit einer relevanten Prozessfrage.',
    },
  },
  s08: {
    title: 'Verfrühte Demo-Anfrage',
    account: 'HR-SaaS-Plattform · 48 Tsd. $ Potenzial · Inbound-Lead',
    situation:
      'Fünf Minuten nach Gesprächsbeginn sagt der Interessent: „Wir haben wenig Zeit – können Sie einfach den Bildschirm teilen und das Dashboard zeigen?“',
    cuePrompt: 'Wie behalten Sie die Kontrolle über Discovery, ohne starr zu wirken?',
    hint: 'Bestätigen Sie die schnelle Demo und erbitten Sie drei Minuten für zwei Ziel-Fragen.',
    options: [
      'Sofort eine generische 35-Minuten-Standarddemo starten.',
      'Die Bildschirmfreigabe verweigern, bis 15 Qualifizierungsfragen beantwortet sind.',
      'Vor der Bildschirmfreigabe nach dem maximalen Budget fragen.',
      'Zusagen, die Plattform in 3 Minuten live zu zeigen, nach zwei kurzen Fragen zur exakten Ausrichtung auf ihren Ablauf.',
    ],
    impact: {
      trust: 'Respektiert das Zeitbudget und wahrt dennoch beratende Struktur.',
      margin: 'Vermeidet Austauschbarkeit durch ungerichtete Feature-Touren.',
      progression: 'Deckt den konkreten Engpass auf, damit die Demo punktgenau trifft.',
      summary: 'Ein kurzes Geben-und-Nehmen verwandelt ungeduldige Demo-Wünsche in fokussierte Bedarfsanalyse.',
    },
  },
  s09: {
    title: 'Vom Wettbewerber Geprägte RFP-Kriterien',
    account: 'Versicherungsgesellschaft · 110 Tsd. $ ARR · Ausschreibung',
    situation:
      'In der Anforderungsliste entdecken Sie ein Nischenkriterium, das wörtlich der Marketingformel Ihres Hauptkonkurrenten entspricht.',
    cuePrompt: 'Wie decken Sie die echten Entscheidungskriterien auf und richten sie neu aus?',
    hint: 'Fragen Sie nach dem Geschäftsrisiko hinter der Vorgabe, statt den Rivalen anzugreifen.',
    options: [
      'Darauf hinweisen, dass der Wettbewerber diesen Punkt offensichtlich verfasst hat.',
      'Fragen, welcher operative Vorfall diese Anforderung ausgelöst hat und welches messbare Ziel dahintersteht.',
      'Zusagen, diese exakte Funktion binnen 60 Tagen nachzubauen.',
      'Den Punkt übergehen und nur eigene Stärken betonen.',
    ],
    impact: {
      trust: 'Sachliche Neugier entlarvt übernommene Checklisten ohne Abwehrhaltung.',
      margin: 'Verhindert kostspielige Roadmap-Versprechen für eine bloße Checklisten-Zeile.',
      progression: 'Lenkt die Bewertung zurück auf messbaren Geschäftsnutzen.',
      summary: 'Das „Warum“ hinter gesetzten Kriterien legt fremde Vorlagen offen und öffnet das Rennen neu.',
    },
  },
  s10: {
    title: 'Reaktivierung eines Funkstillen Leads',
    account: 'HealthTech-Kliniknetz · 62 Tsd. $ ARR · 3 Wochen Funkstille',
    situation:
      'Nach einem guten Erstgespräch hat die Betriebsleitung drei Wochen lang auf zwei Nachfass-E-Mails nicht reagiert.',
    cuePrompt: 'Welche Nachfasstaktik erzielt eine ehrliche Statusantwort?',
    hint: 'Liefern Sie einen frischen Impuls zu ihrem Ziel und erlauben Sie ein klares „aktuell nicht“.',
    options: [
      'Ein kurzes „Ich hole die E-Mail noch einmal nach oben“ senden.',
      'Einen befristeten Rabatt bis Freitag anbieten, um Druck aufzubauen.',
      'Einen relevanten Benchmark zu ihrem genannten Engpass teilen und fragen, ob sich Prioritäten verschoben haben.',
      'Direkt an den CEO eskalieren und fehlende Rückmeldung melden.',
    ],
    impact: {
      trust: 'Relevanz ohne Druck wahrt Augenhöhe und lädt zu offener Antwort ein.',
      margin: 'Vermeidet grundlose Rabatte an schweigende Kontakte.',
      progression: 'Klärt sauber, ob das Projekt aktiv, vertagt oder beendet ist.',
      summary: 'Konkreter Mehrwert plus Erlaubnis zum Abschluss schlägt jedes passive Nachhaken.',
    },
  },
  s11: {
    title: 'Politische Reibung Zwischen Abteilungen',
    account: 'Telekom-Konzern · 320 Tsd. $ ARR · IT gegen Commercial Ops',
    situation:
      'Commercial Ops will schnelle Self-Service-Analytik, während IT-Security einen internen Eigenbau bevorzugt und Ihr Projekt leise bremst.',
    cuePrompt: 'Wie lösen Sie diese interne Blockade während der Discovery auf?',
    hint: 'Erfassen Sie die Governance-Risiken der IT separat, bevor Sie gemeinsame Kriterien definieren.',
    options: [
      'Governance-Risiken gezielt mit der IT klären und beide Teams auf eine gemeinsame Erfolgscharta ausrichten.',
      'Sich klar auf die Seite von Commercial Ops stellen und Überstimmung der IT fordern.',
      'Der IT kommentarlos ein Architektur-PDF ohne Rückfrage senden.',
      'Den Projektumfang radikal kürzen, um die IT außen vor zu lassen.',
    ],
    impact: {
      trust: 'Ernstnehmen von IT-Governance macht Blockierer zu Mitgestaltern.',
      margin: 'Verhindert teure Projektstopps mitten im Rollout.',
      progression: 'Schafft einheitliche Freigabekriterien für das Management.',
      summary: 'Große Deals scheitern zwischen Silos; frühe Ausrichtung entschärft stille Vetos.',
    },
  },
  s12: {
    title: 'Zugang zum Wirtschaftlichen Entscheider',
    account: 'Globaler Frachtdienstleister · 240 Tsd. $ ARR · Logistikleiter',
    situation:
      'Ihr Kontakt auf Direktionsebene führt alle Gespräche und blockt den CCO ab: „Ich präsentiere intern, sobald die Preise final sind.“',
    cuePrompt: 'Welche Taktik verschafft Ihnen direkten Zugang zum Economic Buyer?',
    hint: 'Positionieren Sie den Termin als gemeinsame Hypothesenprüfung statt als Kontrolle Ihres Champions.',
    options: [
      'Ein Treffen mit dem CCO als harte Bedingung vor jeder Preisangabe fordern.',
      'Den CCO direkt über LinkedIn anschreiben und den Direktor umgehen.',
      'Eine allgemeine Preisliste als PDF senden und auf gute interne Weitergabe hoffen.',
      'Ein 15-minütiges Executive-Review vorschlagen, in dem der Direktor gemeinsam mit Ihnen die Strategie vorstellt.',
    ],
    impact: {
      trust: 'Lässt Ihren Champion vor dem CCO gut aussehen und stärkt seine Sichtbarkeit.',
      margin: 'Validiert Wertannahmen vor der Festlegung kommerzieller Konditionen.',
      progression: 'Sichert Vorstandsunterstützung bei voller Loyalität des Champions.',
      summary: 'Champions öffnen Türen nach oben, wenn der Termin ihr eigenes Profil schärft.',
    },
  },
  s13: {
    title: 'Einwand: „Sie sind 20 % Teurer“',
    account: 'Mid-Market SaaS · 54 Tsd. $ ARR · Head of Revenue Ops',
    situation:
      'Der Käufer bevorzugt Ihre Lösung, sagt aber: „Ihr Angebot liegt 20 % über Wettbewerber B – wir brauchen ein Argument gegen die günstigere Option.“',
    cuePrompt: 'Wie reagieren Sie preis- und margenstabil?',
    hint: 'Isolieren Sie, was diese 20 % konkret an Risikominderung, Tempo oder Ertrag kaufen.',
    options: [
      'Sofort die Mitte anbieten und 10 % Rabatt geben.',
      'Wettbewerber B pauschal als Billiglösung abwerten.',
      'Den Abstand anerkennen, entscheidende TCO-Faktoren isolieren und den Netto-ROI-Unterschied beziffern.',
      'Unbegrenzte kostenlose Beratungsstunden drauflegen.',
    ],
    impact: {
      trust: 'Ruhige Finanzlogik gibt dem Einkäufer belastbare Argumente für sein Gremium.',
      margin: 'Schützt Listenpreise vor reflexhaften Nachlässen.',
      progression: 'Lenkt den Blick vom Listenpreis auf risikoadjustierte Rendite.',
      summary: 'Preise verteidigt man nicht mit Adjektiven, sondern mit den versteckten Kosten der Billiglösung.',
    },
  },
  s14: {
    title: 'Ausweichmanöver „Schicken Sie ein Angebot“',
    account: 'Industriegroßhandel · 68 Tsd. $ ARR · Einkaufsleitung',
    situation:
      'Am Ende eines kurzen Gesprächs heißt es: „Klingt gut – senden Sie mir einfach ein formelles Angebot per E-Mail, wir schauen es nächste Woche an.“',
    cuePrompt: 'Welche Antwort verhindert, dass Ihr Angebot im Leeren verpufft?',
    hint: 'Koppeln Sie den Angebotsversand an einen festen 15-Minuten-Abstimmungstermin und klare Kriterien.',
    options: [
      '„Gerne, kommt heute Abend!“ sagen und nächste Woche nachfassen.',
      'Die zwei wichtigsten Bewertungskriterien bestätigen und vorab einen 15-Minuten-Durchsprachetermin buchen.',
      'Stattdessen nur eine grobe Preisspanne per Nachricht schicken.',
      'Jedes Dokument verweigern, solange keine Geheimhaltungsvereinbarung vorliegt.',
    ],
    impact: {
      trust: 'Zeigt Sorgfalt und verhindert unpassende Annahmen im Angebot.',
      margin: 'Verhindert kontextlose Zahlen, die reinen Preisvergleich auslösen.',
      progression: 'Sichert einen terminierten nächsten Schritt im Kalender.',
      summary: 'Ein Angebot ohne vereinbarten Besprechungstermin wird selten im gewünschten Kontext gelesen.',
    },
  },
  s15: {
    title: 'Einwand: „Wir Haben das Selbst Gebaut“',
    account: 'Finanzbroker · 135 Tsd. $ ARR · VP Engineering',
    situation:
      'Der VP Engineering wendet ein: „Unser Team hat bereits interne Skripte gebaut, die 70 % abdecken – warum sollten wir extern zukaufen?“',
    cuePrompt: 'Wie führen Sie das Build-vs-Buy-Gespräch konstruktiv?',
    hint: 'Würdigen Sie die interne Leistung und beziffern Sie laufende Wartungs- und Opportunitätskosten.',
    options: [
      'Den Eigenbau anerkennen und laufende Wartungsstunden sowie Opportunitätskosten für die offenen 30 % beziffern.',
      'Architekturschwächen und technische Schulden der Eigenlösung kritisieren.',
      'Die Lizenz um 40 % senken, um gegen Serverkosten anzutreten.',
      'Zustimmen und bitten, anzurufen, falls die Skripte ausfallen.',
    ],
    impact: {
      trust: 'Respekt vor Entwicklerstolz verhindert Abwehrreaktionen.',
      margin: 'Setzt Lizenzkosten ins Verhältnis zu teurer Senior-Entwicklerzeit.',
      progression: 'Eröffnet eine sachliche Gesamtkostenbetrachtung zwischen Eigenwartung und Kerngeschäft.',
      summary: 'Eigenbau wirkt auf der Lizenzzeile kostenlos, bindet aber teure Entwicklungskapazität.',
    },
  },
  s16: {
    title: 'Sorge vor Migrationsrisiko',
    account: 'Klinikgruppe · 115 Tsd. $ ARR · Betriebsleitung',
    situation:
      'Der Kunde sieht die beste Passung, zögert aber: „Unser Team ist dieses Quartal überlastet – eine Umstellung könnte den Alltag stören.“',
    cuePrompt: 'Welche Taktik nimmt die Umstellungsangst ohne Preisnachlass?',
    hint: 'Minimieren Sie das Risiko durch einen stufenweisen Pilotbetrieb mit klaren Meilensteinen.',
    options: [
      '25 % Rabatt geben, um die interne Arbeitslast auszugleichen.',
      'Ohne Details versichern, die Migration sei „mühelos an einem Nachmittag erledigt“.',
      'Vorschlagen, das gesamte Projekt auf nächstes Jahr zu verschieben.',
      'Einen unterbrechungsfreien Stufen-Piloten an einem Standort mit festen Meilensteinen und Abnahmekriterien vorschlagen.',
    ],
    impact: {
      trust: 'Konkrete Risikominderung beweist Verantwortung über die Unterschrift hinaus.',
      margin: 'Löst ein Umsetzungshindernis methodisch statt über Rabatte.',
      progression: 'Senkt das wahrgenommene Risiko für einen sicheren Start noch im Quartal.',
      summary: 'Operative Bedenken brauchen operative Beweise – strukturierte Meilensteine schlagen Preisnachlässe.',
    },
  },
  s17: {
    title: 'Einkauf Fordert Drei Angebote zum Niedrigsten TCO',
    account: 'Automobilzulieferer · 290 Tsd. $ ARR · Strategischer Einkauf',
    situation:
      'Der Einkauf schaltet sich spät ein: „Die Richtlinie verlangt drei Vergleichsangebote; den Zuschlag erhält der niedrigste Total Cost of Ownership.“',
    cuePrompt: 'Wie verhandeln Sie mit dem Einkauf ohne reine Abwärtsspirale?',
    hint: 'Erweitern Sie die TCO-Formel um messbare Risiko-, Fehler- und Einführungsfaktoren.',
    options: [
      'Den billigsten Wettbewerber unterbieten und auf spätere Zusatzverkäufe hoffen.',
      'Ein transparentes TCO-Modell liefern, das Einführungszeit, Fehlervermeidung und SLA-Wirkung neben der Lizenz abbildet.',
      'Die Teilnahme an formalen Einkaufsverfahren ablehnen.',
      'Den Einkauf umgehen und ohne Bestellung unterschreiben lassen.',
    ],
    impact: {
      trust: 'In TCO-Logik zu argumentieren schafft Glaubwürdigkeit beim Einkauf.',
      margin: 'Schützt Stückpreise durch Verschiebung auf den Gesamtwert.',
      progression: 'Liefert dem Einkauf prüfbare Belege für die hochwertigere Lösung.',
      summary: 'Man überzeugt den Einkauf nicht gegen die TCO-Regel, sondern indem man alle echten TCO-Treiber sichtbar macht.',
    },
  },
  s18: {
    title: 'Engpass bei IT-Sicherheit & Recht am Quartalsende',
    account: 'Regulierter Energiekonzern · 225 Tsd. $ ARR · CISO & Rechtsabteilung',
    situation:
      'Ihr Sponsor möchte nächsten Monat starten, warnt aber: „IT-Security und Legal brauchen erfahrungsgemäß 8 Wochen für neue SaaS-Anbieter.“',
    cuePrompt: 'Welche Executive-Taktik verkürzt den Compliance-Zyklus?',
    hint: 'Starten Sie Security- und AVV-Prüfung parallel zur kaufmännischen Abstimmung.',
    options: [
      'Warten, bis der Preis zu 100 % feststeht, bevor Security oder Recht eingebunden werden.',
      'Den Champion bitten, auf eine Ausnahme von der Sicherheitsprüfung zu drängen.',
      'SOC-2/ISO-Nachweise und Standard-AVV sofort übermitteln, um die Prüfung parallel zur Finalisierung zu fahren.',
      'Einen hohen Monatsend-Rabatt anbieten, falls Legal binnen 5 Tagen freigibt.',
    ],
    impact: {
      trust: 'Vorbereitete Nachweise geben CISO und Juristen sofort Vertrauen.',
      margin: 'Verhindert hektische Endspurt-Rabatte durch vermeidbaren Zeitverzug.',
      progression: 'Beseitigt sequenzielle Wartezeiten durch parallele Bearbeitung.',
      summary: 'Frühe Parallelisierung von Security und Recht verhindert achtwöchige Blockaden auf der Zielgeraden.',
    },
  },
  s19: {
    title: 'Strukturiertes Geben-und-Nehmen-Zugeständnis',
    account: 'Medienagentur-Netzwerk · 78 Tsd. $ ARR · Abschlussgespräch',
    situation:
      'Kurz vor Unterschrift fragt der Käufer: „Können Sie im ersten Jahr 12 % nachlassen, damit es ins Quartalsbudget passt?“',
    cuePrompt: 'Welche Abschlusstaktik schützt die Marge und wahrt Gegenseitigkeit?',
    hint: 'Kein einseitiges Entgegenkommen – tauschen Sie ein begrenztes Entgegenkommen gegen feste Bindung.',
    options: [
      'Eine begrenzte Anpassung von 6 % gegen eine 24-Monats-Bindung mit jährlicher Vorauszahlung tauschen.',
      'Die 12 % sofort genehmigen, um heute abzuschließen.',
      '„Wir geben grundsätzlich keine Rabatte“ sagen und das Gespräch beenden.',
      'Um 12 % kürzen und heimlich Support-Reaktionszeiten reduzieren.',
    ],
    impact: {
      trust: 'Faire Gegenseitigkeit signalisiert verlässliche Preisdisziplin.',
      margin: 'Verbessert Cashflow und Vertragswert bei halbierter Ermäßigung.',
      progression: 'Führt zügig zu ausgewogenen Abschlusskonditionen.',
      summary: 'Jedes Zugeständnis muss messbaren Gegenwert sichern: Laufzeit, Vorkasse oder Volumenbindung.',
    },
  },
  s20: {
    title: 'Aus einem Mündlichen „Ja“ einen Aktionsplan Machen',
    account: 'Retail-Tech-Marke · 92 Tsd. $ ARR · VP Digital',
    situation:
      'Der VP sagt begeistert: „Wir haben uns für Sie entschieden! Schicken Sie alles rüber, wir peilen den Start für nächsten Monat an.“',
    cuePrompt: 'Welche Abschlussdisziplin verhindert Verzögerungen nach dem mündlichen Ja?',
    hint: 'Planen Sie vom gewünschten Go-live rückwärts mit klaren Verantwortlichen und Daten.',
    options: [
      'Den Erfolg feiern, den Vertrag mailen und in zwei Wochen nachhaken.',
      'Einen Unterschriftsbonus bei Rücksendung binnen 24 Stunden anbieten.',
      'Drohen, dass das Onboarding-Team sonst bis Jahresende ausgebucht sei.',
      'Gemeinsam einen datierten Mutual Action Plan rückwärts vom Starttermin über Recht, IT und Finanzen aufsetzen.',
    ],
    impact: {
      trust: 'Zeigt konsequente Umsetzungsorientierung auf das Go-live-Ziel des Kunden.',
      margin: 'Vermeidet künstliche Drucktaktiken.',
      progression: 'Legt versteckte Freigabeschritte sofort offen.',
      summary: 'Ein mündliches Ja ist nur ein Meilenstein – ein datierter Mutual Action Plan sichert den echten Start.',
    },
  },
  s21: {
    title: '25-%-Kürzungsultimatum zum Quartalsende',
    account: 'Enterprise-Logistiker · 180 Tsd. $ ARR · Einkaufsverhandlung',
    situation:
      'Am 28. des Quartals schreibt der Einkauf: „Unser VP unterschreibt morgen nur bei 25 % Jahresrabatt. Sonst verschieben wir ins nächste Quartal.“',
    cuePrompt: 'Wie verteidigen Sie den ACV unter künstlichem Termindruck?',
    hint: 'Halten Sie den Stückpreis fest und passen Sie Umfang oder Startstaffelung an das Budget an.',
    options: [
      'Sofort 25 % nachgeben, um den Umsatz vor dem 30. um Mitternacht zu verbuchen.',
      'Stückpreise halten und einen gestaffelten Nutzer-Hochlauf oder reduzierten Startumfang anbieten.',
      'Verärgert antworten und unfaire Verhandlung vorwerfen.',
      'Im ersten Jahr 25 % kürzen und die Verlängerung stillschweigend verdoppeln.',
    ],
    impact: {
      trust: 'Ruhige Standfestigkeit beweist echte Preise und verhindert künftige Machtspiele.',
      margin: 'Sichert den Stückwert für alle künftigen Erweiterungen.',
      progression: 'Bietet bei echter Budgetgrenze einen gangbaren Weg ohne Margeneinbruch.',
      summary: 'Bei begrenztem Budget passt man Umfang oder Taktung an – niemals den Stückpreis.',
    },
  },
  s22: {
    title: 'Späte Umfangserweiterung in Vertrags-Redlines',
    account: 'Enterprise SaaS · 150 Tsd. $ ARR · Finale Vertragsprüfung',
    situation:
      'In den letzten Vertragsänderungen fügt der Käufer zwei maßgeschneiderte Analysemodule und Zusatz-Workshops kostenfrei ins Leistungsbild ein.',
    cuePrompt: 'Wie schützen Sie Umfang und Marge ohne Unterschriftsverzug?',
    hint: 'Halten Sie das Kernpaket im Zeitplan und lagern Sie Extras in eine bepreiste Phase 2 aus.',
    options: [
      'Die Änderungen einfach mitunterschreiben, um das Quartal nicht zu gefährden.',
      'Den gesamten Vertrag zurücksetzen und die Rechtsprüfung stoppen.',
      'Den vereinbarten Kernumfang bestätigen und die Zusatzmodule sauber als optionale Phase-2-Anlage abtrennen.',
      'Die Formulierung vage lassen, um später nach Unterschrift zu diskutieren.',
    ],
    impact: {
      trust: 'Klare Abgrenzung vorab verhindert Reibungen im späteren Projekt.',
      margin: 'Stoppt unbezahlte Zusatzleistungen.',
      progression: 'Hält das Haupt-Unterschriftsdatum stabil und schafft klare Ausbauperspektive.',
      summary: 'Das Auslagern später Zusatzwünsche in Phase 2 wahrt Tempo und volle Deal-Wirtschaftlichkeit.',
    },
  },
  s23: {
    title: 'Sponsorwechsel in Letzter Minute',
    account: 'Finanzgruppe · 310 Tsd. $ ARR · Neuer COO Im Amt',
    situation:
      'Kurz vor der Schlussfreigabe stoppt ein neu eingestellter COO alle laufenden Lieferantenverträge für 30 Tage zur Strategieprüfung.',
    cuePrompt: 'Welcher Executive-Schritt gewinnt den neuen Sponsor schnell?',
    hint: 'Verbinden Sie Ihre validierten Kennzahlen direkt mit den 90-Tage-Zielen des neuen COO.',
    options: [
      'Mit dem Champion ein 1-Seiten-Impact-Memo liefern, das validierte KPIs mit dem Top-90-Tage-Ziel des COO verknüpft.',
      'Den Einkauf erinnern, dass das Angebot unabhängig vom neuen COO am Freitag ausläuft.',
      'Den Preis um 20 % senken, um wie ein schneller Erfolg zu wirken.',
      'Passiv 30 Tage abwarten, bis das interne Audit endet.',
    ],
    impact: {
      trust: 'Respektiert das Mandat des neuen Entscheiders und stärkt Ihren Champion.',
      margin: 'Verteidigt vereinbarte Konditionen durch strategischen Nutzenbeleg.',
      progression: 'Macht aus einer pauschalen 30-Tage-Pause eine priorisierte Prüfung.',
      summary: 'Neue Führungskräfte streichen unklare Altprojekte und geben Vorhaben frei, die ihre ersten 90 Tage tragen.',
    },
  },
  s24: {
    title: 'Enterprise-Hochlauf mit Preisschutz',
    account: 'Globale Konsummarke · 420 Tsd. $ Potenzial · 3 Jahre Laufzeit',
    situation:
      'Der Käufer verlangt ab Tag eins den vollen Konzernmengenrabatt, obwohl im ersten Jahr nur 25 % der Lizenzen starten und erst im zweiten Jahr 100 % folgen.',
    cuePrompt: 'Welche Vertragsstruktur verbindet stufenweisen Ausbau mit geschützter Marge?',
    hint: 'Knüpfen Sie Mengenpreise an vertraglich verbindliche Ausbaustufen statt Jahr-3-Rabatte auf Jahr-1-Volumen zu geben.',
    options: [
      'Den 100-%-Volumenpreis bedingungslos schon im ersten Jahr ohne Ausbauzusage gewähren.',
      'Jede Staffelung ablehnen und ab Tag eins 100 % Abrechnung fordern.',
      'Kleines Jahr 1 mit unverbindlichem Handschlagversprechen für nächstes Jahr akzeptieren.',
      'Einen vertraglichen 3-Jahres-Ramp-Plan mit garantierten Meilensteinen und gesicherten Staffelpreisen vereinbaren.',
    ],
    impact: {
      trust: 'Passt Rechnungsstellung fair an den realen Rollout-Rhythmus an.',
      margin: 'Sichert planbares mehrjähriges ARR-Wachstum im Tausch gegen Mengenpreise.',
      progression: 'Beseitigt Einstiegshürden durch überkaufte Lizenzen.',
      summary: 'Vertragliche Ramp-Pläne tauschen verlässliche Volumensichtbarkeit gegen langfristigen Preisschutz.',
    },
  },
};
