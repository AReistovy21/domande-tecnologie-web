window.QUIZ_BANKS = window.QUIZ_BANKS || {};
window.QUIZ_BANKS.is = {
  id: "is",
  shortName: "Ing. del Software",
  eyebrow: "Ingegneria del Software",
  title: "Raccolta Domande d'Esame",
  storageKey: "is_quiz_state_v1",
  questions: [
    // =========================================================================
    // DOMANDE A RISPOSTA MULTIPLA / CROCETTE (1–25)
    // =========================================================================
    {
      id: 1,
      section: "mcq",
      topic: "Introduzione e Processi",
      type: "mcq",
      question: "Secondo il CHAOS Report, perché consegnare un progetto software nei tempi (on-time) e nel budget (within-budget) non basta da solo a definirlo un successo?",
      options: [
        "Perché conta anche il valore consegnato agli utenti, la qualità, la sicurezza, la sostenibilità operativa e l'effettiva adozione del prodotto",
        "Perché tempo e budget sono irrilevanti nei progetti software moderni",
        "Perché il successo si misura esclusivamente tramite il numero di righe di codice (LOC) prodotte",
        "Perché solo i progetti sviluppati con modello Waterfall possono essere valutati su tempo e budget"
      ],
      correctIndex: 0,
      explanation: "Un progetto può rispettare perfettamente piano e budget consegnando un prodotto che nessuno utilizza, oppure sforare leggermente generando enorme valore: vanno valutati anche valore, qualità, sicurezza e adozione effettiva."
    },
    {
      id: 2,
      section: "mcq",
      topic: "Introduzione e Processi",
      type: "multi",
      question: "Quali tra le seguenti fanno parte delle metriche DORA usate per misurare le performance di delivery?",
      options: [
        "Deployment frequency",
        "Change lead time",
        "Change fail rate",
        "Lines of Code per developer",
        "Failed deployment recovery time"
      ],
      correctIndices: [0, 1, 2, 4],
      explanation: "Le metriche DORA misurano throughput (Deployment frequency, Change lead time, Failed deployment recovery time) e instabilità (Change fail rate, Deployment rework rate). Le LOC per sviluppatore non sono una metrica DORA."
    },
    {
      id: 3,
      section: "mcq",
      topic: "Requirements Engineering",
      type: "mcq",
      question: "Secondo lo standard ISO/IEC/IEEE 29148, qual è la corretta gerarchia dei livelli di requisiti dal più generale al più specifico?",
      options: [
        "Business (BRS) → Stakeholder (StRS) → System (SyRS) → Software (SRS)",
        "Software (SRS) → System (SyRS) → Stakeholder (StRS) → Business (BRS)",
        "System (SyRS) → Business (BRS) → Software (SRS) → Stakeholder (StRS)",
        "Stakeholder (StRS) → Business (BRS) → Software (SRS) → System (SyRS)"
      ],
      correctIndex: 0,
      explanation: "Si parte dal perché di business (BRS), poi i bisogni degli stakeholder (StRS), le funzioni dell'intero sistema (SyRS) e infine i requisiti allocati al software (SRS)."
    },
    {
      id: 4,
      section: "mcq",
      topic: "Requirements Engineering",
      type: "mcq",
      question: "Nella gestione e prioritizzazione dei requisiti, a cosa serve la tecnica AHP (Analytic Hierarchy Process)?",
      options: [
        "A confrontare i requisiti a coppie (pairwise comparison) per ricavarne pesi relativi e un ranking strutturato",
        "A generare automaticamente il diagramma delle classi a partire dagli Use Case",
        "A misurare la complessità ciclomatica delle specifiche scritte in linguaggio naturale",
        "A sostituire completamente le review con gli stakeholder"
      ],
      correctIndex: 0,
      explanation: "AHP confronta i requisiti a coppie con una scala da 1 a 9 e normalizza la matrice per ottenere i pesi percentuali (es. su valore e costo)."
    },
    {
      id: 5,
      section: "mcq",
      topic: "Requirements Engineering",
      type: "mcq",
      question: "Nella tracciabilità dei requisiti (Kotonya & Sommerville), cosa collega la tracciabilità «Forward-from»?",
      options: [
        "Collega un requisito agli elementi di design e implementazione che lo realizzano",
        "Collega un requisito alla sua fonte o stakeholder creatore",
        "Collega il codice sorgente alla persona che ha scritto il requisito",
        "Collega i test di unità al budget di progetto"
      ],
      correctIndex: 0,
      explanation: "Forward-from collega i requisiti in avanti verso design e implementazione; Backward-from collega i requisiti indietro verso le fonti/stakeholder."
    },
    {
      id: 6,
      section: "mcq",
      topic: "Coesione dei Componenti",
      type: "mcq",
      question: "Quale principio di coesione dei componenti afferma di raggruppare nello stesso componente le classi che cambiano per le stesse motivazioni e negli stessi momenti (equivalente dell'SRP a livello di componente)?",
      options: [
        "CCP (Common Closure Principle)",
        "REP (Reuse/Release Equivalence Principle)",
        "CRP (Common Reuse Principle)",
        "ADP (Acyclic Dependencies Principle)"
      ],
      correctIndex: 0,
      explanation: "Il CCP raggruppa classi con le stesse ragioni di cambiamento per massimizzare la manutenibilità; REP riguarda l'unità di rilascio/versionamento e CRP evita di forzare dipendenze inutili (ISP per componenti)."
    },
    {
      id: 7,
      section: "mcq",
      topic: "Dipendenze tra Componenti",
      type: "mcq",
      question: "Nella metrica di instabilità dei componenti I = Fan-out / (Fan-in + Fan-out), cosa indica un valore I = 0?",
      options: [
        "Un componente massimamente stabile (molti dipendono da lui, lui non dipende da nessuno)",
        "Un componente massimamente instabile (dipende da molti, nessuno dipende da lui)",
        "Un componente che contiene un ciclo di dipendenze",
        "Un componente composto solo da classi concrete senza interfacce"
      ],
      correctIndex: 0,
      explanation: "Con Fan-out = 0 e Fan-in > 0 si ha I = 0: il componente non dipende da altri ma altri dipendono da lui, quindi è molto stabile (difficile da modificare senza impattare altri)."
    },
    {
      id: 8,
      section: "mcq",
      topic: "Dipendenze tra Componenti",
      type: "mcq",
      question: "Secondo il principio SAP (Stable Abstractions Principle) e la Main Sequence (A + I = 1), in quale zona critica cade un componente molto stabile (I ≈ 0) e molto concreto (A ≈ 0)?",
      options: [
        "Zone of Pain (difficile da modificare perché molti dipendono da lui, e rigido perché non astratto)",
        "Zone of Uselessness (astrazioni inutilizzate da nessuno)",
        "Main Sequence (equilibrio ideale tra stabilità e astrattezza)",
        "Zone of High Cohesion"
      ],
      correctIndex: 0,
      explanation: "Un componente concreto e molto stabile cade nella Zone of Pain (es. librerie rigide di cui tutti dipendono); un componente molto astratto e instabile (A ≈ 1, I ≈ 1) cade nella Zone of Uselessness."
    },
    {
      id: 9,
      section: "mcq",
      topic: "Principi SOLID",
      type: "mcq",
      question: "Quale principio SOLID afferma che i moduli ad alto livello non devono dipendere da moduli a basso livello, ma entrambi devono dipendere da astrazioni?",
      options: [
        "DIP (Dependency Inversion Principle)",
        "LSP (Liskov Substitution Principle)",
        "OCP (Open/Closed Principle)",
        "ISP (Interface Segregation Principle)"
      ],
      correctIndex: 0,
      explanation: "Il Dependency Inversion Principle (DIP) inverte la direzione delle dipendenze facendole puntare verso interfacce/astrazioni stabili."
    },
    {
      id: 10,
      section: "mcq",
      topic: "Principi SOLID",
      type: "mcq",
      question: "Quale principio SOLID richiede che gli oggetti di una sottoclasse possano sostituire quelli della superclasse senza alterare la correttezza del programma?",
      options: [
        "LSP (Liskov Substitution Principle)",
        "SRP (Single Responsibility Principle)",
        "DIP (Dependency Inversion Principle)",
        "CRP (Common Reuse Principle)"
      ],
      correctIndex: 0,
      explanation: "Il principio di sostituzione di Liskov (LSP) garantisce che le sottoclassi rispettino il contratto comportamentale della superclasse."
    },
    {
      id: 11,
      section: "mcq",
      topic: "Design Pattern",
      type: "mcq",
      question: "In un sistema di catering si vogliono aggiungere nuove modalità di consegna (standard, fascia oraria, refrigerata) selezionabili e modificabili a runtime senza toccare la classe Ordine. Quale design pattern è più adatto?",
      options: [
        "Strategy",
        "Singleton",
        "Composite",
        "Adapter"
      ],
      correctIndex: 0,
      explanation: "Strategy incapsula una famiglia di algoritmi intercambiabili (le politiche di calcolo del costo di consegna) dietro un'interfaccia comune, permettendo di cambiarli a runtime e rispettando l'OCP."
    },
    {
      id: 12,
      section: "mcq",
      topic: "Design Pattern",
      type: "mcq",
      question: "Qual è la differenza principale tra i design pattern Decorator e Proxy?",
      options: [
        "Decorator aggiunge dinamicamente nuove responsabilità/comportamenti a un oggetto componendolo a strati; Proxy controlla l'accesso a un oggetto mantenendo la stessa interfaccia",
        "Decorator è un pattern creazionale, mentre Proxy è comportamentale",
        "Proxy permette solo di aggiungere funzionalità grafiche, Decorator gestisce solo chiamate di rete",
        "Sono esattamente lo stesso pattern con due nomi diversi"
      ],
      correctIndex: 0,
      explanation: "Pur condividendo una struttura simile (wrapping sulla stessa interfaccia), l'intento è diverso: Decorator arricchisce il comportamento componendo wrapper, Proxy media/controlla l'accesso (es. lazy loading, sicurezza, caching, accesso remoto)."
    },
    {
      id: 13,
      section: "mcq",
      topic: "Design Pattern",
      type: "mcq",
      question: "Quale pattern permette di trattare in modo uniforme sia singoli oggetti (foglie) sia composizioni gerarchiche di oggetti (alberi)?",
      options: [
        "Composite",
        "Facade",
        "Bridge",
        "Observer"
      ],
      correctIndex: 0,
      explanation: "Il pattern Composite organizza gli oggetti in strutture ad albero (parte-tutto) esponendo la stessa interfaccia sia per i nodi foglia sia per i nodi composti."
    },
    {
      id: 14,
      section: "mcq",
      topic: "Design Pattern",
      type: "mcq",
      question: "Quale pattern definisce lo scheletro di un algoritmo in un metodo della superclasse, delegando alle sottoclassi l'implementazione di alcuni passi specifici?",
      options: [
        "Template Method",
        "Strategy",
        "Chain of Responsibility",
        "Builder"
      ],
      correctIndex: 0,
      explanation: "Template Method usa l'ereditarietà per fissare la struttura dell'algoritmo nella classe base lasciando alle sottoclassi i passi variabili (hook/primitive operations)."
    },
    {
      id: 15,
      section: "mcq",
      topic: "Design Pattern",
      type: "mcq",
      question: "Qual è la differenza tra Adapter e Facade?",
      options: [
        "Adapter converte l'interfaccia di una classe in un'altra attesa dal client; Facade fornisce un'interfaccia unificata e semplificata per un intero sottosistema complesso",
        "Facade converte una singola classe incompatibile, Adapter semplifica un sottosistema",
        "Adapter crea famiglie di oggetti correlati, Facade garantisce una sola istanza",
        "Entrambi servono esclusivamente a gestire notifiche asincrone"
      ],
      correctIndex: 0,
      explanation: "Adapter fa collaborare interfacce incompatibili; Facade nasconde la complessità di un sottosistema dietro un punto d'accesso più semplice."
    },
    {
      id: 16,
      section: "mcq",
      topic: "UML",
      type: "mcq",
      question: "In un Activity Diagram UML, qual è la differenza critica tra un nodo Merge (◇) e un nodo Join (▬)?",
      options: [
        "Merge riunisce rami alternativi (da Decision) senza attendere; Join sincronizza rami paralleli (da Fork) aspettando che tutti terminino",
        "Join riunisce rami alternativi di un if/else; Merge sincronizza thread paralleli",
        "Sono equivalenti e intercambiabili in ogni diagramma",
        "Merge termina l'intero diagramma, Join termina solo un singolo ramo"
      ],
      correctIndex: 0,
      explanation: "Chiudere un Decision (rami alternativi) con un Join provoca un deadlock perché il secondo ramo non arriverà mai."
    },
    {
      id: 17,
      section: "mcq",
      topic: "UML",
      type: "mcq",
      question: "In un Use Case Diagram, in che direzione punta la freccia di una relazione «extend»?",
      options: [
        "Dal caso d'uso estendente (opzionale) verso il caso d'uso base",
        "Dal caso d'uso base verso il caso d'uso estendente",
        "Sempre dall'attore secondario verso l'attore primario",
        "È bidirezionale e non ha punta"
      ],
      correctIndex: 0,
      explanation: "In «include» la freccia punta dal caso d'uso base a quello incluso (obbligatorio); in «extend» punta dal caso d'uso estendente (opzionale/condizionale) verso quello base."
    },
    {
      id: 18,
      section: "mcq",
      topic: "UML",
      type: "mcq",
      question: "In un Class Diagram UML, cosa distingue la Composizione (rombo pieno) dall'Aggregazione (rombo vuoto)?",
      options: [
        "Nella Composizione esiste una forte dipendenza del ciclo di vita: se il contenitore viene distrutto, anche le parti vengono distrutte; nell'Aggregazione le parti sopravvivono",
        "Nell'Aggregazione le parti muoiono con il contenitore, nella Composizione sopravvivono",
        "La Composizione indica ereditarietà tra classi, l'Aggregazione indica realizzazione di interfacce",
        "Non c'è alcuna differenza semantica, cambia solo lo stile grafico"
      ],
      correctIndex: 0,
      explanation: "Composizione = relazione tutto-parte forte (es. Fattura e VociFattura); Aggregazione = relazione tutto-parte debole (es. Dipartimento e Professori)."
    },
    {
      id: 19,
      section: "mcq",
      topic: "Metriche Software",
      type: "mcq",
      question: "Che cosa misura la complessità ciclomatica di McCabe di una funzione o metodo?",
      options: [
        "Il numero di cammini linearmente indipendenti nel Control Flow Graph (legato ai punti decisionali)",
        "Il numero totale di righe di codice commentate",
        "Il numero di classi che ereditano da una superclasse",
        "Il tempo di esecuzione in millisecondi sul caso peggiore"
      ],
      correctIndex: 0,
      explanation: "V(G) = E - N + 2P (o numero di regioni / predicati + 1): misura la complessità del flusso di controllo e fornisce un limite inferiore ai casi di test per il basis path testing."
    },
    {
      id: 20,
      section: "mcq",
      topic: "Metriche Software",
      type: "multi",
      question: "Quali tra le seguenti appartengono alla suite delle metriche CK (Chidamber & Kemerer) per il software orientato agli oggetti?",
      options: [
        "WMC (Weighted Methods per Class)",
        "DIT (Depth of Inheritance Tree)",
        "CBO (Coupling Between Object classes)",
        "LCOM (Lack of Cohesion in Methods)",
        "MTBF (Mean Time Between Failures)"
      ],
      correctIndices: [0, 1, 2, 3],
      explanation: "Le 6 metriche CK sono WMC, DIT, NOC (Number of Children), CBO, RFC (Response For a Class) e LCOM. MTBF è una metrica di affidabilità operativa."
    },
    {
      id: 21,
      section: "mcq",
      topic: "Testing e QA",
      type: "mcq",
      question: "Qual è la differenza tra Verifica e Validazione secondo la definizione classica (Boehm)?",
      options: [
        "Verifica = «stiamo costruendo il prodotto nel modo giusto?» (rispetto alle specifiche); Validazione = «stiamo costruendo il prodotto giusto?» (rispetto ai bisogni reali)",
        "Verifica = test effettuati dal cliente finale; Validazione = analisi statica del compilatore",
        "Validazione = verificare la sintassi del codice; Verifica = raccogliere i requisiti",
        "Sono sinonimi e indicano entrambi lo unit testing"
      ],
      correctIndex: 0,
      explanation: "Verifica controlla la conformità rispetto alle specifiche di fase; Validazione verifica che il sistema soddisfi i reali bisogni degli utenti/stakeholder."
    },
    {
      id: 22,
      section: "mcq",
      topic: "Testing e QA",
      type: "mcq",
      question: "Qual è la corretta catena causale tra errore umano, difetto e fallimento?",
      options: [
        "Un errore umano (mistake) introduce un difetto (fault/bug) nel codice, che quando eseguito può causare un fallimento (failure) osservabile",
        "Un fallimento causa un difetto, che provoca un errore umano",
        "Un difetto è sempre visibile all'utente finale anche se il codice non viene mai eseguito",
        "Errore, difetto e fallimento sono sinonimi intercambiabili"
      ],
      correctIndex: 0,
      explanation: "Errore umano (azione dello sviluppatore) → Difetto/Fault (anomalia statica nell'artefatto) → Fallimento/Failure (comportamento errato a runtime)."
    },
    {
      id: 23,
      section: "mcq",
      topic: "Testing e QA",
      type: "mcq",
      question: "Quale criterio di copertura white-box richiede che ogni singola condizione atomica possa determinare in modo indipendente l'esito complessivo della decisione, senza dover provare tutte le 2^n combinazioni?",
      options: [
        "MC/DC (Modified Condition/Decision Coverage)",
        "Statement Coverage",
        "Decision (Branch) Coverage",
        "Multiple Condition Coverage"
      ],
      correctIndex: 0,
      explanation: "MC/DC garantisce l'indipendenza di ogni condizione sull'esito della decisione con un numero lineare (n+1) di test anziché esponenziale (2^n come Multiple Condition Coverage)."
    },
    {
      id: 24,
      section: "mcq",
      topic: "Testing e QA",
      type: "mcq",
      question: "Qual è la differenza tra Confirmation Testing (re-testing) e Regression Testing?",
      options: [
        "Confirmation Testing verifica che uno specifico difetto sia stato risolto; Regression Testing verifica che le modifiche non abbiano introdotto nuovi difetti in parti già funzionanti",
        "Regression Testing verifica solo il bug appena corretto; Confirmation Testing misura le prestazioni",
        "Confirmation Testing è sempre manuale, Regression Testing è solo analisi statica",
        "Non esiste alcuna differenza"
      ],
      correctIndex: 0,
      explanation: "Dopo una modifica si esegue prima il confirmation testing sul difetto corretto e poi il regression testing sul resto del sistema."
    },
    {
      id: 25,
      section: "mcq",
      topic: "AI-Native Software Engineering",
      type: "mcq",
      question: "Che cosa si intende per Specification-Driven Development nello sviluppo assistito da AI?",
      options: [
        "Un approccio in cui si definiscono specifiche chiare, strutturate e verificabili (requisiti, contratti, criteri di accettazione) prima di generare codice, usandole per guidare e verificare l'output dell'AI",
        "Generare direttamente codice tramite prompt brevi e iterare finché compila senza scrivere documenti",
        "Eliminare completamente la fase di testing perché l'LLM garantisce la correttezza",
        "Sostituire l'architetto software con un agente autonomo senza revisione umana"
      ],
      correctIndex: 0,
      explanation: "Lo Specification-Driven Development mette specifiche precise e criteri di verifica al centro, riducendo ambiguità e allucinazioni rispetto al puro prompting ad hoc."
    },

    // =========================================================================
    // DOMANDE APERTE UFFICIALI (26–55) — da DomandePossibiliIs_2026-2027.pdf
    // =========================================================================
    {
      id: 26,
      section: "open",
      topic: "Introduzione",
      type: "recall",
      question: "Quali differenze emergono tra lo sviluppo di un programma semplice e quello di un sistema software complesso, considerando dimensione, dipendenze, persone, processi e necessità di coordinamento?",
      expectedAnswer: "• Dimensione e complessità: un programma semplice ha poche classi/funzioni e flusso lineare; un sistema complesso ha decine/migliaia di componenti con complessità in ampiezza (breadth: feature, utenti, interfacce) e profondità (depth: dipendenze, cicli, interazioni).\n• Dipendenze: nel programma semplice solo libreria standard e risorse locali; nei sistemi complessi librerie esterne, DB, API, servizi cloud e infrastruttura distribuita (gestiti con modularizzazione, alta coesione, basso accoppiamento).\n• Persone e coordinamento: singolo sviluppatore vs team cross-funzionali con ruoli specialistici; i canali di comunicazione esplodono e servono ownership chiara e artefatti condivisi.\n• Processi: leggero vs processo esplicito (CI/CD, review, tracciabilità) per coordinare le 3 P (Process, Product, People) e metriche DORA.",
      explanation: "Ricorda le dimensioni: Breadth/Depth, dipendenze esterne, comunicazione di team e coordinamento delle 3 P."
    },
    {
      id: 27,
      section: "open",
      topic: "Introduzione",
      type: "recall",
      question: "Che cosa si intende per ingegneria del software e quali sono i problemi che questa disciplina si propone di affrontare?",
      expectedAnswer: "Nata alla conferenza NATO del 1968 in risposta alla 'crisi del software', secondo SWEBOK è l'applicazione di approcci sistematici, disciplinati e misurabili allo sviluppo, esercizio, manutenzione ed evoluzione del software lungo tutto il ciclo di vita.\n\nAffronta problemi tecnici e socio-tecnici: requisiti e architettura, design/costruzione/testing, delivery e manutenzione, qualità e sicurezza, processi/tool, lavoro di squadra, etica professionale (IEEE-CS/ACM Code of Ethics: 8 principi), economia, gestione rischi e misurazione.",
      explanation: "È una disciplina socio-tecnica che va ben oltre la sola programmazione."
    },
    {
      id: 28,
      section: "open",
      topic: "Introduzione",
      type: "recall",
      question: "Quali attività e artefatti compongono il ciclo di vita di un prodotto software, dalla comprensione del problema al rilascio, esercizio e manutenzione?",
      expectedAnswer: "Attività (iterative e sovrapposte): 1) Comprensione del problema e requisiti (funzionali, non funzionali, vincoli), 2) Stima dell'effort (ideal vs calendar time), 3) Progettazione architetturale e di dettaglio (componenti verticali/orizzontali), 4) Implementazione e controlli qualità (standard, code review, analisi statica, unit test), 5) Integrazione continua (CI/CD) e System/Acceptance Testing, 6) Rilascio e formazione, 7) Esercizio, supporto e manutenzione.\n\nArtefatti: codice sorgente, specifiche requisiti e criteri di accettazione, suite di test, specifiche API, configurazioni, Infrastructure as Code, pipeline di deploy, documentazione di design/operativa, matrici di tracciabilità e SBOM.",
      explanation: "Un prodotto software comprende molti artefatti oltre al solo codice eseguibile."
    },
    {
      id: 29,
      section: "open",
      topic: "Requirements Engineering",
      type: "recall",
      question: "Che cosa si intende per Requirements Engineering? Quali sono le principali attività del processo?",
      expectedAnswer: "Il Requirements Engineering (RE) è la disciplina che identifica, analizza, specifica, valida e gestisce i requisiti, creando una comprensione condivisa tra stakeholder e team.\n\nAttività principali (iterative): 1) Elicitation (raccolta bisogni), 2) Analysis & Negotiation (organizzazione, consistenza, gestione conflitti, prioritizzazione), 3) Definition (linguaggio naturale, modelli, prototipi), 4) Specification & Validation (BRS/StRS/SyRS/SRS secondo ISO/IEC/IEEE 29148, review, prototipi, criteri di accettazione), 5) Requirements Management (tracciabilità, versioning, baseline e gestione cambiamenti).",
      explanation: "Il livello di formalità del RE si adatta a rischio, normative, dimensione e contesto del progetto."
    },
    {
      id: 30,
      section: "open",
      topic: "Requirements Engineering",
      type: "recall",
      question: "Come si svolge l’elicitation dei requisiti? Discutere fonti, stakeholder, tecniche e differenza tra elicitation ad alto livello e di dettaglio.",
      expectedAnswer: "• Fonti e stakeholder: clienti, utenti, manager, operatori, manutentori, regolatori; sistemi esistenti, documentazione, regole di business, normative, dati operativi/ticket, API esterne.\n• Tecniche: interviste, workshop, osservazione/contextual inquiry, analisi documenti, questionari, prototipi, scenari ed esempi.\n• High-level elicitation: definisce motivazione di business, obiettivi misurabili, stakeholder, scope (in/out), funzionalità principali, assunzioni e vincoli.\n• Low-level (detailed) elicitation: approfondisce le 6 dimensioni (funzionalità individuali, business workflow/use case, dati e formati, UI, interfacce con sistemi esterni, vincoli/qualità).",
      explanation: "High-level chiarisce il 'perché' e lo scope di business; Low-level precisa le 6 dimensioni operative."
    },
    {
      id: 31,
      section: "open",
      topic: "Requirements Engineering",
      type: "recall",
      question: "Che cosa si intende per analisi e negoziazione dei requisiti? Discutere organizzazione, completezza e consistenza, gestione dei conflitti e criteri di prioritizzazione.",
      expectedAnswer: "• Organizzazione: trasforma i dati grezzi dell'elicitation verificando completezza e consistenza tramite clustering (es. Business Flow BF-n o Use Case).\n• Gestione conflitti (VORD): riconosce che stakeholder diversi hanno punti di vista (viewpoint) differenti; mappa i viewpoint sui servizi per scoprire duplicati e negoziare compromessi.\n• Prioritizzazione: ordina i requisiti in base a valore di business, urgenza, costo/effort, rischio, vincoli normativi, dipendenze e riduzione dell'incertezza. Tecniche strutturate includono AHP (confronto a coppie su scala 1–9).",
      explanation: "L'analisi trasforma bisogni grezzi e spesso contrastanti in un insieme coerente e prioritizzato."
    },
    {
      id: 32,
      section: "open",
      topic: "Requirements Engineering",
      type: "recall",
      question: "Come si validano i requisiti con gli stakeholder? Discutere il ruolo di review, scenari, modelli e prototipi e il collegamento con i criteri di accettazione.",
      expectedAnswer: "La validazione verifica che i requisiti siano chiari, completi, coerenti e rispondano ai bisogni reali prima di affrontare costi implementativi.\n• Review e walkthrough: informali (Agile), ispezioni formali o ibride per trovare ambiguità e omissioni.\n• Scenari e modelli: esempi concreti, Input-Process-Output, diagrammi UML (Use Case, Activity), DFD, ER.\n• Prototipi: bassa fedeltà (wireframe/schizzi) o alta fedeltà per validare UI e flussi (senza sostituire la specifica).\n• Criteri di accettazione: dagli scenari validati derivano gli acceptance test e l'accordo formale con il cliente.",
      explanation: "Validare presto con review, modelli e prototipi evita rework costosi a valle."
    },
    {
      id: 33,
      section: "open",
      topic: "Design Pattern",
      type: "recall",
      question: "Quali problemi di progettazione affrontano i design pattern e come si collegano a principi quali separazione delle responsabilità, estensibilità, dipendenza da astrazioni, composizione e polimorfismo?",
      expectedAnswer: "I design pattern offrono soluzioni riutilizzabili e collaudate a problemi ricorrenti di progettazione OO, migliorando manutenibilità, riuso e comunicazione nel team.\n• Separazione delle responsabilità: isolano ciò che varia da ciò che resta stabile (es. Strategy, State, Observer).\n• Estensibilità (OCP): permettono di aggiungere comportamenti senza modificare il codice esistente (es. Decorator, Factory, Strategy).\n• Dipendenza da astrazioni e polimorfismo: il client programma verso interfacce/classi astratte anziché implementazioni concrete.\n• Preferenza per la composizione rispetto all'ereditarietà: evita gerarchie rigide ed esplosione di sottoclassi (es. Decorator, Strategy, Bridge).",
      explanation: "I pattern concretizzano i principi OO: incapsula ciò che varia, programma verso interfacce, preferisci la composizione."
    },
    {
      id: 34,
      section: "open",
      topic: "Design Pattern",
      type: "recall",
      question: "Come si possono organizzare le responsabilità di creazione degli oggetti? Confronta Simple Factory, Factory Method e Abstract Factory.",
      expectedAnswer: "Istanziazioni dirette con `new` accoppiano il client alle classi concrete. I pattern creazionali disaccoppiano creazione e utilizzo:\n• Simple Factory (idiom): una classe/metodo statico centralizza lo switch di creazione; semplice ma va modificata per nuovi prodotti (viola OCP).\n• Factory Method: definisce un'interfaccia/metodo astratto di creazione nella superclasse e lascia alle sottoclassi decidere quale classe concreta istanziare (rispetta OCP).\n• Abstract Factory: fornisce un'interfaccia per creare intere famiglie di oggetti correlati o dipendenti tra loro senza specificarne le classi concrete.",
      explanation: "Simple Factory centralizza; Factory Method delega tramite ereditarietà; Abstract Factory crea famiglie coerenti di prodotti."
    },
    {
      id: 35,
      section: "open",
      topic: "Architettura e SOLID",
      type: "recall",
      question: "Che cosa distingue il design architetturale dal design di dettaglio? E che cosa sono gli ADR (Architectural Decision Records)?",
      expectedAnswer: "• Architettura vs Design: l'architettura riguarda le decisioni strategiche a lungo termine e ad alto impatto (struttura del sistema, stili, confini dei componenti, stack tecnologico, caratteristiche non funzionali); il design di dettaglio riguarda decisioni tattiche a breve termine su come implementare singole funzionalità (classi, metodi, pattern, diagrammi UML).\n• ADR (Architectural Decision Records): documenti sintetici che tracciano il 'perché' delle scelte architetturali in 7 sezioni: Titolo, Status (Proposta/Accettata/Soppressa), Contesto, Decisione, Conseguenze, Governance, Note aggiuntive.",
      explanation: "L'architettura fissa i vincoli strutturali difficili da cambiare; gli ADR ne preservano il razionale."
    },
    {
      id: 36,
      section: "open",
      topic: "Architettura e SOLID",
      type: "recall",
      question: "Quali sono i 5 principi SOLID e come si applicano alla progettazione di software manutenibile ed estensibile?",
      expectedAnswer: "• SRP (Single Responsibility): una classe/modulo deve avere una sola ragione per cambiare (un solo attore).\n• OCP (Open/Closed): aperto alle estensioni, chiuso alle modifiche (estendi tramite nuove classi/interfacce invece di modificare codice testato).\n• LSP (Liskov Substitution): le sottoclassi devono essere sostituibili alle superclassi senza rompere il contratto.\n• ISP (Interface Segregation): meglio interfacce piccole e specifiche che una grossa interfaccia generica (i client non devono dipendere da metodi che non usano).\n• DIP (Dependency Inversion): moduli ad alto e basso livello devono dipendere entrambi da astrazioni, non da dettagli concreti.",
      explanation: "SOLID riduce l'accoppiamento, isola i cambiamenti e rende il sistema estensibile e testabile."
    },
    {
      id: 37,
      section: "open",
      topic: "Coesione e Dipendenze",
      type: "recall",
      question: "Come si progettano componenti coesi (REP, CCP, CRP) e come si gestiscono le dipendenze tra componenti (ADP, SDP, SAP)?",
      expectedAnswer: "Principi di coesione (in tensione tra loro):\n• REP (Reuse/Release Equivalence): l'unità di riuso è l'unità di rilascio versionato.\n• CCP (Common Closure): raggruppa classi che cambiano insieme (allarga i componenti, utile all'inizio).\n• CRP (Common Reuse): non forzare dipendenze inutili (rimpicciolisce i componenti, utile a maturità).\n\nPrincipi di dipendenza:\n• ADP (Acyclic Dependencies): nessun ciclo nel grafo delle dipendenze (si rompe con DIP o estraendo un componente comune).\n• SDP (Stable Dependencies): dipendi nella direzione della stabilità (I = Fan-out / (Fan-in + Fan-out)).\n• SAP (Stable Abstractions): un componente stabile deve essere anche astratto (A = classi astratte / totali), rimanendo vicino alla Main Sequence (D = |A + I - 1| ≈ 0).",
      explanation: "REP/CCP/CRP bilanciano i confini interni; ADP/SDP/SAP governano le dipendenze esterne."
    },
    {
      id: 38,
      section: "open",
      topic: "Stili Architetturali",
      type: "recall",
      question: "Confronta i principali stili architetturali (Layered, Modular Monolith, Microkernel, Microservices, Event-Driven), discutendone struttura, vantaggi, limiti e contesti d'uso.",
      expectedAnswer: "• Layered (a strati): partizionamento tecnico orizzontale (Presentation, Business, Persistence, DB). Semplice ed economico, ma scarsa scalabilità/agilità e rischio 'architecture sinkhole'.\n• Modular Monolith: singolo deploy ma partizionato per domini/moduli ben isolati; ottimo compromesso tra semplicità operativa e modularità.\n• Microkernel (Plug-in): core minimo + plugin estensibili (es. IDE, browser); eccellente estensibilità.\n• Microservices: servizi indipendenti per dominio con proprio DB e deploy autonomo; alta scalabilità, fault isolation ed evolvibilità, ma alta complessità distribuita, latenza e costi operativi.\n• Event-Driven: comunicazione asincrona via broker/code/topic; altissimo disaccoppiamento e scalabilità/reattività, ma consistenza eventuale e debugging complesso.",
      explanation: "Non esiste uno stile universalmente migliore: si sceglie in base ai trade-off sulle caratteristiche architetturali richieste."
    },
    {
      id: 39,
      section: "open",
      topic: "Clean Architecture",
      type: "recall",
      question: "Quali sono gli obiettivi e i principi della Clean Architecture?",
      expectedAnswer: "Obiettivo: rendere la logica di business indipendente da framework, UI, database e agenti esterni, massimizzando testabilità e manutenibilità nel tempo.\n\nStruttura a cerchi concentrici: Entities (regole di business aziendali) → Use Cases (regole applicative) → Interface Adapters (controller, presenter, gateway) → Frameworks & Drivers (web, DB, UI).\n\nRegola delle dipendenze: le dipendenze del codice sorgente possono puntare SOLO verso l'interno (verso le policy di più alto livello); per far uscire dati/chiamate verso DB o UI si applica la Dependency Inversion (DIP).",
      explanation: "Il cuore è la Dependency Rule: il dominio non conosce mai DB, framework o UI."
    },
    {
      id: 40,
      section: "open",
      topic: "Metriche Software",
      type: "recall",
      question: "Che cosa sono coesione e accoppiamento e come influenzano la modularità del software?",
      expectedAnswer: "• Coesione: misura quanto gli elementi interni a un modulo cooperano verso un unico scopo ben definito (dalla peggiore alla migliore: coincidenziale, logica, temporale, procedurale, comunicazionale, sequenziale, funzionale). Si desidera ALTA coesione.\n• Accoppiamento: misura il grado di interdipendenza tra moduli distinti (es. content, common/globale, control, stamp, data coupling). Si desidera BASSO accoppiamento.\n• Impatto: alta coesione e basso accoppiamento migliorano comprensibilità, riusabilità, testabilità e localizzano l'impatto delle modifiche (riducendo l'effetto a cascata).",
      explanation: "Regola d'oro della modularità: alta coesione interna, basso accoppiamento esterno."
    },
    {
      id: 41,
      section: "open",
      topic: "Metriche Software",
      type: "recall",
      question: "Confronta LOC, livello di annidamento, complessità ciclomatica di McCabe e fan-in / fan-out, discutendone significato e limiti.",
      expectedAnswer: "• LOC (Lines of Code): misura la dimensione; semplice ma dipende da linguaggio, stile e formattazione (non misura complessità né qualità).\n• Livello di annidamento (nesting): profondità di if/loop annidati; alto nesting riduce drasticamente leggibilità.\n• Complessità ciclomatica di McCabe: conta i cammini linearmente indipendenti nel CFG; utile per individuare codice troppo complesso e stimare i casi di test, ma non cattura complessità dei dati o delle chiamate.\n• Fan-in / Fan-out: Fan-in = quanti moduli dipendono dal modulo (alto = forte riuso ma modifiche rischiose); Fan-out = da quanti moduli dipende (alto = forte accoppiamento e fragilità).",
      explanation: "Nessuna metrica da sola basta: vanno sempre interpretate insieme e nel contesto del progetto."
    },
    {
      id: 42,
      section: "open",
      topic: "Implementazione",
      type: "recall",
      question: "Che cosa si intende per programmazione difensiva, asserzioni e refactoring (con il ruolo di code smell e test automatici)?",
      expectedAnswer: "• Programmazione difensiva: proteggere il codice da input invalidi e condizioni anomale tramite validazione degli input ai confini del sistema, gestione esplicita di errori/eccezioni e principi fail-fast.\n• Asserzioni: controlli eseguibili di invarianti e pre/post-condizioni che devono essere sempre veri (per intercettare bug di programmazione in sviluppo/test, non per gestire errori attesi dell'utente).\n• Refactoring: migliorare la struttura interna del codice preservandone il comportamento osservabile esterno. Si applica quando emergono code smell (duplicazione, metodi troppo lunghi, god class, feature envy) e richiede una solida suite di test automatici per garantire assenza di regressioni.",
      explanation: "Validazione per errori esterni attesi, asserzioni per bug interni; refactoring guidato da code smell e protetto da test automatici."
    },
    {
      id: 43,
      section: "open",
      topic: "Testing e QA",
      type: "recall",
      question: "Confronta i quattro livelli di testing: Unit, Integration, System e Acceptance Testing.",
      expectedAnswer: "• Unit Testing: verifica singole unità (metodi/classi) in isolamento (spesso con stub/mock); svolto dagli sviluppatori.\n• Integration Testing: verifica le interazioni e i contratti tra più componenti/moduli o servizi esterni.\n• System Testing: verifica il sistema completo end-to-end (requisiti funzionali e non funzionali come prestazioni e sicurezza) in ambiente simile alla produzione.\n• Acceptance Testing: verifica che il sistema soddisfi i bisogni di business e i criteri di accettazione concordati con cliente/utenti (UAT).",
      explanation: "I 4 livelli sono complementari: ogni livello individua classi di difetti diverse."
    },
    {
      id: 44,
      section: "open",
      topic: "Testing e QA",
      type: "recall",
      question: "Come si progettano test black-box mediante partizioni di equivalenza (Equivalence Class Testing) e analisi dei valori limite (Boundary Value Analysis)?",
      expectedAnswer: "• Partizioni di equivalenza: si suddivide il dominio degli input in classi di equivalenza (valide e non valide) tali che tutti i valori di una classe dovrebbero comportarsi in modo analogo; si sceglie almeno un rappresentante per ogni classe (riducendo drasticamente il numero di test).\n• Analisi dei valori limite (BVA): poiché molti bug si annidano sui confini (es. < invece di <=), si testano i valori esattamente sul bordo e immediatamente adiacenti (min-1, min, min+1, max-1, max, max+1).\n• Limiti: dipende dalla qualità della specifica e non garantisce copertura di tutti i cammini interni del codice (da integrare con white-box).",
      explanation: "Equivalence partitioning riduce lo spazio di input; BVA concentra i test sui confini critici."
    },
    {
      id: 45,
      section: "open",
      topic: "Testing e QA",
      type: "recall",
      question: "Confronta i principali criteri di copertura strutturale white-box: Statement, Decision, Condition, Decision/Condition, MC/DC e Multiple Condition Coverage.",
      expectedAnswer: "• Statement Coverage: ogni istruzione eseguita almeno una volta (criterio più debole; non copre rami else mancanti).\n• Decision (Branch) Coverage: ogni decisione assume sia vero che falso (implica Statement).\n• Condition Coverage: ogni condizione atomica assume vero e falso (non garantisce Decision).\n• Decision/Condition Coverage: combina Decision e Condition.\n• MC/DC: ogni condizione atomica dimostra di influenzare indipendentemente l'esito della decisione (standard in sistemi critici, costo lineare n+1).\n• Multiple Condition Coverage: tutte le 2^n combinazioni di valori di verità (più forte ma esplosione esponenziale).",
      explanation: "Gerarchia tipica: Statement < Decision < Decision/Condition < MC/DC < Multiple Condition."
    },
    {
      id: 46,
      section: "open",
      topic: "Configuration Management",
      type: "recall",
      question: "Che cosa si intende per Software Configuration Management (SCM) e quale ruolo hanno versioning, branching e merging?",
      expectedAnswer: "L'SCM è la disciplina che identifica, controlla e traccia tutte le versioni degli artefatti software (codice, configurazioni, dipendenze, documentazione, build) per garantire riproducibilità e coerenza in team.\n• Controllo di versione: mantiene la storia completa delle modifiche e permette rollback e audit.\n• Branching: consente sviluppo parallelo e isolato (feature, bugfix, release) senza destabilizzare il ramo principale.\n• Merging: reintegra le modifiche dei branch gestendo eventuali conflitti (più frequente è il merge, come in CI/trunk-based, minore è il rischio di conflitti complessi).",
      explanation: "SCM garantisce tracciabilità, riproducibilità delle build e lavoro parallelo sicuro."
    },
    {
      id: 47,
      section: "open",
      topic: "Supporto e Manutenzione",
      type: "recall",
      question: "Quali sono le principali tipologie di manutenzione software e perché il supporto post-rilascio è cruciale nel ciclo di vita?",
      expectedAnswer: "La manutenzione rappresenta spesso la quota maggioritaria dei costi del ciclo di vita di un sistema longevo.\nTipologie:\n• Correttiva: correzione di difetti/bug emersi in esercizio.\n• Adattiva: adeguamento a cambiamenti dell'ambiente (OS, DB, normativa, API esterne).\n• Perfettiva: miglioramento di prestazioni, usabilità o aggiunta di nuove funzionalità.\n• Preventiva: refactoring e riduzione del technical debt per prevenire problemi futuri.\n\nIl supporto si organizza su più livelli (assistenza utenti/workaround vs team tecnico per patch ed evoluzioni), gestendo incident, patch e rilascio controllato degli aggiornamenti.",
      explanation: "Ricorda le 4 categorie: Correttiva, Adattiva, Perfettiva, Preventiva."
    },
    {
      id: 48,
      section: "open",
      topic: "AI-Native Software Engineering",
      type: "recall",
      question: "Quali opportunità e quali rischi introduce l'AI generativa nello sviluppo software, e che cos'è il Context Engineering?",
      expectedAnswer: "• Opportunità: accelerazione di prototyping, boilerplate, analisi, generazione test, documentazione ed esplorazione di alternative architetturali.\n• Rischi/limiti: codice plausibile ma sottilmente errato, vulnerabilità di sicurezza, dipendenze inventate/obsolete, violazione dell'architettura, technical debt accelerato e perdita di comprensione del team. La responsabilità di verifica, qualità e architettura resta umana.\n• Context Engineering: progettare e fornire intenzionalmente agli agenti AI il contesto giusto (specifiche, vincoli architetturali, ADR, convenzioni, codice rilevante, test e strumenti) affinché l'output sia coerente, affidabile e verificabile.",
      explanation: "L'AI amplifica ciò che esiste già: senza specifiche, contesto curato e test rigorosi amplifica anche i difetti."
    },

    // =========================================================================
    // COLLEGAMENTI (49–52)
    // =========================================================================
    {
      id: 49,
      section: "interactive",
      topic: "Design Pattern",
      type: "matching",
      question: "Associa ciascun Design Pattern al problema che risolve.",
      choices: [
        "Incapsulare una famiglia di algoritmi intercambiabili a runtime",
        "Notificare automaticamente una lista di oggetti al cambiare dello stato di un soggetto",
        "Aggiungere dinamicamente responsabilità a un oggetto avvolgendolo in strati",
        "Convertire l'interfaccia di una classe in un'altra attesa dal client",
        "Garantire che una classe abbia una sola istanza con punto di accesso globale"
      ],
      pairs: [
        { prompt: "Strategy", answerIndex: 0 },
        { prompt: "Observer", answerIndex: 1 },
        { prompt: "Decorator", answerIndex: 2 },
        { prompt: "Adapter", answerIndex: 3 },
        { prompt: "Singleton", answerIndex: 4 }
      ],
      explanation: "Strategy = algoritmi intercambiabili; Observer = notifica 1-a-N; Decorator = responsabilità dinamiche; Adapter = compatibilità interfacce; Singleton = istanza unica."
    },
    {
      id: 50,
      section: "interactive",
      topic: "Principi SOLID",
      type: "matching",
      question: "Abbina ciascun principio SOLID alla sua definizione corretta.",
      choices: [
        "Una classe deve avere una sola ragione per cambiare",
        "Aperto all'estensione, chiuso alla modifica",
        "Le sottoclassi devono poter sostituire le superclassi senza rompere il comportamento",
        "Nessun client deve essere forzato a dipendere da metodi che non usa",
        "Moduli ad alto e basso livello devono dipendere entrambi da astrazioni"
      ],
      pairs: [
        { prompt: "SRP", answerIndex: 0 },
        { prompt: "OCP", answerIndex: 1 },
        { prompt: "LSP", answerIndex: 2 },
        { prompt: "ISP", answerIndex: 3 },
        { prompt: "DIP", answerIndex: 4 }
      ],
      explanation: "SRP = Single Responsibility; OCP = Open/Closed; LSP = Liskov Substitution; ISP = Interface Segregation; DIP = Dependency Inversion."
    },
    {
      id: 51,
      section: "interactive",
      topic: "Supporto e Manutenzione",
      type: "matching",
      question: "Abbina ciascuna tipologia di manutenzione software alla sua finalità.",
      choices: [
        "Eliminare bug e malfunzionamenti riscontrati in esercizio",
        "Adeguare il sistema a modifiche di OS, hardware, librerie o normative",
        "Migliorare prestazioni, usabilità o aggiungere nuove funzionalità",
        "Ristrutturare il codice (refactoring) per ridurre il debito tecnico futuro"
      ],
      pairs: [
        { prompt: "Manutenzione Correttiva", answerIndex: 0 },
        { prompt: "Manutenzione Adattiva", answerIndex: 1 },
        { prompt: "Manutenzione Perfettiva", answerIndex: 2 },
        { prompt: "Manutenzione Preventiva", answerIndex: 3 }
      ],
      explanation: "Correttiva → bug; Adattiva → ambiente/normative; Perfettiva → miglioramenti/nuove feature; Preventiva → refactoring proattivo."
    },
    {
      id: 52,
      section: "interactive",
      topic: "UML",
      type: "matching",
      question: "Associa ciascun elemento UML al suo significato corretto.",
      choices: [
        "Relazione tutto-parte forte: se il contenitore muore, le parti muoiono",
        "Relazione tutto-parte debole: le parti sopravvivono al contenitore",
        "Sincronizza rami paralleli in un Activity Diagram aspettando tutti i flussi",
        "Riunisce rami alternativi (if/else) in un Activity Diagram senza attendere",
        "Frammento di Sequence Diagram per modellare un if/else"
      ],
      pairs: [
        { prompt: "Composizione (rombo pieno)", answerIndex: 0 },
        { prompt: "Aggregazione (rombo vuoto)", answerIndex: 1 },
        { prompt: "Join (barra nera)", answerIndex: 2 },
        { prompt: "Merge (rombo vuoto)", answerIndex: 3 },
        { prompt: "Combined Fragment alt", answerIndex: 4 }
      ],
      explanation: "Composizione = ciclo di vita vincolato; Aggregazione = ciclo di vita indipendente; Join = sincronizza paralleli; Merge = riunisce alternativi; alt = if/else."
    }
  ]
};
