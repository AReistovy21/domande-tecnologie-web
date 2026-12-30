window.QUIZ_BANKS = window.QUIZ_BANKS || {};
window.QUIZ_BANKS.tw = {
  id: "tw",
  shortName: "Tecnologie Web",
  eyebrow: "Tecnologie Web",
  title: "Raccolta Domande d'Esame",
  storageKey: "tw_quiz_state_v1",
  questions: [
  // =========================================================================
  // PARTE 1: DOMANDE APERTE (1–22)
  // =========================================================================
  {
    id: 1,
    section: "open",
    topic: "Architettura Web",
    type: "recall",
    question: "Descrivi le differenze principali tra Web statico e Web dinamico, evidenziando vantaggi e limiti di ciascun approccio (con un esempio per il limite del Web statico) e spiegando come viene costruita la pagina lato server nel modello dinamico (citando almeno due componenti).",
    expectedAnswer: "Web statico: il server invia file già pronti (HTML, CSS, JS) senza elaborazione. Vantaggi: semplicità, velocità, basso carico server. Limite principale: contenuti uguali per tutti gli utenti e aggiornamento manuale oneroso (es. un e-commerce con migliaia di prodotti o un sito di notizie richiederebbe di modificare manualmente i file HTML a ogni cambio di prezzo o disponibilità).\n\nWeb dinamico: la pagina viene generata al momento della richiesta combinando logica applicativa e dati aggiornati. Componenti lato server: Web Server (es. Nginx/Apache), Application Server / motore di esecuzione (es. Python/Flask, PHP, Node.js) e Database (es. PostgreSQL, MySQL).",
    explanation: "Confronta la consegna diretta di file statici con la generazione dinamica tramite Web Server, Application Server e Database."
  },
  {
    id: 2,
    section: "open",
    topic: "Architettura 3-Tier",
    type: "recall",
    question: "Nominate i tre livelli dell'architettura a 3 tier e la responsabilità di ciascuno. Che cosa si intende per «collasso verso l'alto»? Quando è accettabile e perché serve comunque implementare alcuni controlli lato server?",
    expectedAnswer: "Tre livelli:\n• Presentation Tier: interfaccia utente nel browser.\n• Application/Logic Tier: logica di business, elaborazione richieste, autenticazione.\n• Data Tier: persistenza e gestione dati nel DBMS.\n\nCollasso verso l'alto: spostamento di parte della logica applicativa sul client (browser), tipico delle SPA (es. React). È accettabile per migliorare reattività e UX e ridurre il carico sul server. I controlli lato server (validazione, autenticazione, autorizzazione) restano indispensabili perché il client è sotto il controllo dell'utente e può essere manipolato.",
    explanation: "Il client non è mai fidato: validazione e sicurezza devono sempre restare anche lato server."
  },
  {
    id: 3,
    section: "open",
    topic: "Architettura 3-Tier",
    type: "recall",
    question: "Descrivi la distribuzione verticale e orizzontale dei servizi nell'architettura a 3 tier utilizzata per le applicazioni web. Fornisci esempi di come vengono gestiti i vari livelli (presentazione, logica applicativa e dati) in ciascun tipo di distribuzione e spiega i vantaggi e gli svantaggi di ciascun approccio.",
    expectedAnswer: "Distribuzione verticale: i 3 livelli vengono separati su macchine/nodi distinti specializzati per ruolo (es. server web/frontend, application server, database server). Vantaggi: specializzazione hardware, isolamento e sicurezza. Svantaggi: latenza di rete tra livelli e collo di bottiglia se un singolo nodo si satura.\n\nDistribuzione orizzontale: replicazione dello stesso livello su più macchine in parallelo (es. più application server dietro un load balancer, repliche del DB). Vantaggi: alta scalabilità, fault tolerance e bilanciamento del carico. Svantaggi: maggiore complessità architetturale e gestione della consistenza dello stato/dati.",
    explanation: "Verticale separa i ruoli su nodi distinti; orizzontale replica lo stesso livello per scalare e tollerare guasti."
  },
  {
    id: 4,
    section: "open",
    topic: "HTTP e Stato",
    type: "recall",
    question: "Che cosa significa che HTTP è stateless? Quale problema crea per un sito di e-commerce e con quale meccanismo si risolve? Descrivete inoltre i tre scope dello stato (request, session, application) con un esempio per ciascuno.",
    expectedAnswer: "Stateless: ogni richiesta HTTP è indipendente e il server non conserva memoria delle richieste precedenti. In un e-commerce impedirebbe di ricordare l'utente loggato o il carrello tra una pagina e l'altra; si risolve tramite sessioni e cookie (es. Session ID).\n\nTre scope:\n• Request: vale solo per la singola richiesta/risposta (es. parametri di un form o messaggi di errore).\n• Session: vale per l'intera sessione di un singolo utente (es. carrello o dati di login).\n• Application: condiviso tra tutti gli utenti dell'app (es. configurazioni globali, catalogo prodotti o contatore visite totali).",
    explanation: "Request = singola richiesta; Session = singolo utente tra richieste; Application = globale per tutti gli utenti."
  },
  {
    id: 5,
    section: "open",
    topic: "HTTP e Stato",
    type: "recall",
    question: "Qual è la differenza tra interazione stateless e stateful nelle applicazioni Web? Elenca vantaggi e svantaggi e descrivi un esempio per ciascuna delle due.",
    expectedAnswer: "Stateless: il server non mantiene stato tra le richieste; ogni richiesta contiene tutte le info necessarie. Vantaggi: scalabilità, semplicità, resilienza. Svantaggi: overhead nei dati inviati, difficile gestire flussi complessi. Esempio: API REST pubblica che restituisce il meteo di una città.\n\nStateful: il server (o client+server) mantiene lo stato della conversazione tra richieste. Vantaggi: supporta flussi complessi e personalizzazione. Svantaggi: consumo di memoria lato server, difficoltà nel bilanciamento del carico. Esempio: home banking o checkout di un e-commerce.",
    explanation: "Stateless privilegia scalabilità e semplicità; stateful facilita flussi multi-step e personalizzazione."
  },
  {
    id: 6,
    section: "open",
    topic: "HTTP e REST",
    type: "recall",
    question: "Che cos'è un'operazione idempotente? Indicate un metodo HTTP idempotente e uno non idempotente. Perché l'idempotenza è importante in un'interazione stateless? Descrivere un esempio concreto.",
    expectedAnswer: "Un'operazione è idempotente se eseguirla una volta o più volte di seguito produce lo stesso effetto sullo stato del server.\n• Metodo idempotente: GET, PUT o DELETE.\n• Metodo non idempotente: POST.\n\nIn un protocollo stateless su rete inaffidabile, se il client non riceve risposta (timeout), può ritentare in sicurezza una richiesta idempotente senza creare effetti collaterali (es. ripetere una PUT /utenti/5 aggiorna sempre lo stesso utente; ripetere una POST /pagamenti rischierebbe di addebitare due volte la carta).",
    explanation: "L'idempotenza rende sicuri i retry automatici in caso di timeout o errori di rete."
  },
  {
    id: 7,
    section: "open",
    topic: "Sessioni e Cookie",
    type: "recall",
    question: "Definisci cos'è una sessione e cosa sono i cookie. Spiega come vengono utilizzati per l'autenticazione e il mantenimento dello stato in HTTP (con esempi concreti di applicazioni) e descrivi le principali problematiche di sicurezza legate ai cookie.",
    expectedAnswer: "Sessione: meccanismo lato server per mantenere informazioni relative a un utente durante la navigazione.\nCookie: piccolo file di testo inviato dal server (header Set-Cookie) e memorizzato dal browser, reinviato automaticamente a ogni richiesta successiva (header Cookie).\n\nUso: il server genera un Session ID, lo invia in un cookie e lo usa per riconoscere l'utente autenticato (es. e-commerce, social network, email web).\n\nSicurezza: furto di cookie tramite XSS (mitigato con flag HttpOnly), intercettazione su rete non cifrata (mitigato con flag Secure e HTTPS), attacchi CSRF (mitigato con SameSite), e problemi di privacy/tracciamento (cookie di terze parti).",
    explanation: "Ricorda i tre flag chiave di difesa: HttpOnly (contro XSS), Secure (solo HTTPS) e SameSite (contro CSRF)."
  },
  {
    id: 8,
    section: "open",
    topic: "Protocollo HTTP",
    type: "recall",
    question: "Spiega le principali differenze tra HTTP/1.0, HTTP/1.1, HTTP/2 e HTTP/3.",
    expectedAnswer: "• HTTP/1.0: connessioni one-shot (una connessione TCP per ogni risorsa, poi chiusa).\n• HTTP/1.1: connessioni persistenti (Keep-Alive), pipelining (soggetto a head-of-line blocking), header Host.\n• HTTP/2: protocollo binario, multiplexing su singola connessione TCP, compressione header (HPACK), server push.\n• HTTP/3: basato su QUIC (sopra UDP), stream indipendenti che eliminano l'head-of-line blocking a livello di trasporto e riducono la latenza di connessione.",
    explanation: "L'evoluzione mira a ridurre latenza e head-of-line blocking fino al passaggio da TCP a QUIC/UDP."
  },
  {
    id: 9,
    section: "open",
    topic: "URI, URL e URN",
    type: "recall",
    question: "Spiega cosa sono le URI e differenzia tra URL e URN, facendo esempi pratici.",
    expectedAnswer: "• URI (Uniform Resource Identifier): è la categoria generale che identifica univocamente una risorsa. Si divide in:\n• URL (Uniform Resource Locator): indica dove si trova la risorsa e come accedervi (es. https://www.esempio.it/index.html).\n• URN (Uniform Resource Name): identifica la risorsa tramite un nome unico e persistente, indipendente dalla sua posizione (es. urn:isbn:978-88-04-66823-7).",
    explanation: "URL = localizzatore (dove/come); URN = nome persistente indipendente dalla posizione."
  },
  {
    id: 10,
    section: "open",
    topic: "HTML5 e DOM",
    type: "recall",
    question: "Che cos’è il DOM in HTML5 e come viene utilizzato in JavaScript per modificare dinamicamente una pagina HTML?",
    expectedAnswer: "Il DOM (Document Object Model) è la rappresentazione ad albero in memoria del documento HTML creata dal browser, in cui ogni tag, attributo e testo è un nodo/oggetto. JavaScript utilizza le API del DOM (es. document.querySelector(), createElement(), textContent, addEventListener()) per leggere, modificare, aggiungere o rimuovere elementi e stili dinamicamente senza ricaricare la pagina.",
    explanation: "Il DOM funge da ponte ad albero tra il documento HTML e il codice JavaScript."
  },
  {
    id: 11,
    section: "open",
    topic: "HTML5",
    type: "recall",
    question: "Descrivi che cos’è il tag <span> e illustra un esempio.",
    expectedAnswer: "<span> è un contenitore generico inline privo di significato semantico proprio, usato per raggruppare porzioni di testo o elementi inline al fine di applicare stili CSS o manipolarli con JavaScript senza andare a capo.\n\nEsempio: <p>Il prezzo è <span class=\"sconto\">19,99 €</span>.</p>.",
    explanation: "È l'equivalente inline di <div>: non introduce interruzioni di riga."
  },
  {
    id: 12,
    section: "open",
    topic: "CSS",
    type: "recall",
    question: "Illustra definizione, scopo e vantaggi dei CSS. Descrivi le differenze tra stili interni, inline ed esterni.",
    expectedAnswer: "CSS (Cascading Style Sheets) definisce la presentazione grafica (colori, font, layout) dei documenti HTML. Vantaggi: separazione tra contenuto e presentazione, riusabilità, manutenibilità e coerenza visiva.\n\n• Inline: attributo style nel singolo tag (alta priorità, poca riusabilità).\n• Interni: dentro il tag <style> nell'<head> (valgono solo per quella pagina).\n• Esterni: file .css collegato con <link> (riutilizzabili su tutto il sito e memorizzabili in cache dal browser).",
    explanation: "I CSS esterni sono lo standard consigliato perché separano il codice e sfruttano la cache del browser."
  },
  {
    id: 13,
    section: "open",
    topic: "CSS",
    type: "recall",
    question: "Nel contesto dei CSS, esistono tre diverse origini delle regole di stile. Cosa si intende per origine autore, utente e browser?",
    expectedAnswer: "• Browser (User Agent): stili predefiniti applicati dal browser se non specificati altri stili.\n• Utente: fogli di stile personalizzati configurati dall'utente finale (es. per accessibilità, font più grandi).\n• Autore: fogli di stile scritti dallo sviluppatore del sito web (hanno normalmente la precedenza su browser e utente, salvo regole !important dell'utente).",
    explanation: "La cascata CSS risolve i conflitti tra queste tre origini (User Agent < Utente < Autore, invertito per !important)."
  },
  {
    id: 14,
    section: "open",
    topic: "Eventi e Interazione",
    type: "recall",
    question: "Qual è la differenza tra un evento locale e un evento remoto nella gestione delle interazioni in una pagina web?",
    expectedAnswer: "• Evento locale: gestito interamente lato client (browser) tramite JavaScript modificando il DOM, senza contattare il server (es. apertura di un menu a tendina, validazione sintattica di un campo).\n• Evento remoto: richiede l'invio di una richiesta al server per ottenere o salvare dati (es. invio di un form con postback o richiesta asincrona AJAX per caricare i comuni di una provincia).",
    explanation: "Locale = solo browser/DOM; Remoto = coinvolge una richiesta di rete verso il server."
  },
  {
    id: 15,
    section: "open",
    topic: "AJAX",
    type: "recall",
    question: "Spiega il funzionamento di AJAX. Confronta l'uso di XMLHttpRequest con Fetch API, evidenziando vantaggi e svantaggi.",
    expectedAnswer: "AJAX permette di scambiare dati con il server in modo asincrono e aggiornare parti della pagina senza ricaricarla interamente.\n\n• XMLHttpRequest (XHR): API storica basata su eventi/callback (onreadystatechange); più verbosa ma supportata anche da browser molto vecchi e con gestione nativa del progresso di upload.\n• Fetch API: API moderna basata su Promise (compatibile con async/await); sintassi molto più pulita e leggibile, ma non rigetta automaticamente la Promise per errori HTTP come 404 o 500 (va controllato response.ok).",
    explanation: "XHR usa callback e supporta il progresso upload nativamente; Fetch usa Promise/async-await ma richiede il controllo su response.ok."
  },
  {
    id: 16,
    section: "open",
    topic: "AJAX",
    type: "recall",
    question: "Descrivi la sequenza degli eventi che avviene quando si utilizza AJAX in una pagina web, dall'inizio della richiesta all'esecuzione dell'azione finale.",
    expectedAnswer: "1. L'utente compie un'azione (es. clic) che attiva un gestore di eventi JavaScript.\n2. JavaScript crea una richiesta asincrona (es. XMLHttpRequest o fetch) e la invia al server in background.\n3. Il server elabora la richiesta (eventualmente interrogando il database) e restituisce i dati (es. in formato JSON).\n4. Il browser riceve la risposta e invoca la funzione di callback (o risolve la Promise).\n5. JavaScript elabora i dati ricevuti e aggiorna dinamicamente solo la parte interessata del DOM.",
    explanation: "Tutto avviene in background senza ricaricare l'intera pagina HTML."
  },
  {
    id: 17,
    section: "open",
    topic: "UX e Sessioni",
    type: "recall",
    question: "Come può essere utilizzato il concetto di \"conversazione\" nelle applicazioni web per migliorare l'esperienza utente, considerando l'insieme delle pagine coinvolte e le interfacce di input/output per la comunicazione tra di esse?",
    expectedAnswer: "Considera l'interazione utente-applicazione non come una serie di pagine isolate, ma come un flusso continuo e coerente (supportato dalla sessione) che guida l'utente verso un obiettivo (es. un wizard di registrazione o un checkout). Le interfacce di I/O (form, feedback visivi, navigazione guidata) mantengono il contesto tra le pagine migliorando usabilità ed esperienza utente.",
    explanation: "La conversazione trasforma pagine scollegate in un percorso guidato e contestuale grazie alla sessione."
  },
  {
    id: 18,
    section: "open",
    topic: "Web Framework e MVC",
    type: "recall",
    question: "Descrivi l'architettura Model-View-Controller (MVC) in un web framework.",
    expectedAnswer: "Pattern architetturale che separa le responsabilità in tre componenti:\n• Model: gestione dei dati, accesso al database e logica di business.\n• View: interfaccia utente e presentazione dei dati.\n• Controller: riceve gli input/richieste HTTP dell'utente, coordina l'aggiornamento del Model e seleziona la View da restituire.",
    explanation: "MVC separa dati/logica (Model), presentazione (View) e coordinamento delle richieste (Controller)."
  },
  {
    id: 19,
    section: "open",
    topic: "React",
    type: "recall",
    question: "Il Virtual DOM in React rappresenta un'ottimizzazione significativa rispetto alla manipolazione diretta del DOM tradizionale. Spiega cos'è il Virtual DOM, introduci il concetto di reconciliation e il ruolo del Virtual DOM nel rendering. Quali sono i vantaggi in termini di performance? Fornisci un esempio di uno scenario dove il Virtual DOM farebbe una differenza significativa rispetto al DOM tradizionale.",
    expectedAnswer: "Il Virtual DOM è una rappresentazione leggera in memoria del DOM reale mantenuta da React. Quando lo stato cambia, React genera un nuovo Virtual DOM e, tramite la reconciliation (algoritmo di diffing), lo confronta con la versione precedente per calcolare il set minimo di modifiche da applicare al DOM reale.\n\nVantaggi: riduce le costose operazioni di manipolazione diretta e repaint/reflow del DOM reale.\nEsempio: una dashboard finanziaria o una tabella con migliaia di righe in cui cambia solo il valore di poche celle al secondo.",
    explanation: "La reconciliation applica al DOM reale solo le differenze minime calcolate in memoria."
  },
  {
    id: 20,
    section: "open",
    topic: "React",
    type: "recall",
    question: "Qual è il ruolo dei componenti in React e come contribuiscono alla modularità?",
    expectedAnswer: "I componenti sono unità indipendenti e riutilizzabili che incapsulano struttura (JSX), logica e stato. Permettono di scomporre interfacce complesse in parti piccole, testabili e manutenibili, componibili tra loro come blocchi da costruzione.",
    explanation: "Incapsulamento, riusabilità e composizione sono i pilastri della modularità in React."
  },
  {
    id: 21,
    section: "open",
    topic: "SEO e Semantic Web",
    type: "recall",
    question: "Spiega cosa si intende per SEO, i tre pilastri principali (On-Page, Off-Page e Technical) e come si integrano nel processo di crawling, indexing e ranking di un motore di ricerca come Google. Descrivi come le tecnologie del Semantic Web agiscano a vantaggio della SEO.",
    expectedAnswer: "SEO (Search Engine Optimization) è l'insieme di pratiche per migliorare la visibilità organica sui motori di ricerca.\n• Tre pilastri: On-Page (contenuti, keyword, tag HTML), Off-Page (backlink, autorevolezza) e Technical (velocità, mobile-friendly, sitemap, HTTPS).\n• Fasi del motore: crawling (scoperta delle pagine dai bot), indexing (analisi e archiviazione nell'indice) e ranking (ordinamento dei risultati per rilevanza).\n• Semantic Web: i dati strutturati (es. Schema.org in JSON-LD) aiutano i motori a comprendere il significato esatto delle entità, abilitando rich snippet e migliore posizionamento.",
    explanation: "Technical SEO facilita crawling/indexing; On-Page e Off-Page incidono sul ranking; il Semantic Web arricchisce comprensione e rich snippet."
  },
  {
    id: 22,
    section: "open",
    topic: "Semantic Web",
    type: "recall",
    question: "Qual è la definizione di Ontologia? Perché le ontologie sono utili e qual è il loro ruolo nel Semantic Web?",
    expectedAnswer: "Un'ontologia è una rappresentazione formale ed esplicita di un dominio di conoscenza, che definisce classi (concetti), proprietà e relazioni tra essi (es. tramite OWL). Nel Semantic Web è fondamentale per garantire un vocabolario condiviso, permettere l'interoperabilità tra sistemi eterogenei e consentire il ragionamento automatico (inferenza) da parte delle macchine.",
    explanation: "Le ontologie forniscono un vocabolario formale condiviso che abilita interoperabilità e inferenza automatica."
  },

  // =========================================================================
  // PARTE 2: DOMANDE A RISPOSTA MULTIPLA / CROCETTE (23–79, ovvero #1–#57)
  // =========================================================================
  {
    id: 23,
    section: "mcq",
    topic: "URI, URL e URN",
    type: "mcq",
    question: "Qual è la relazione corretta tra URI, URL e URN?",
    options: [
      "URL e URN sono due specializzazioni di URI: l'URL indica dove e come raggiungere la risorsa, l'URN la identifica con un nome indipendente dalla posizione",
      "L'URI è un tipo particolare di URL usato solo dal protocollo HTTP",
      "URL e URN sono sinonimi: cambia solo il nome usato in contesti diversi",
      "L'URN indica il protocollo da usare, l'URL il nome della risorsa"
    ],
    correctIndex: 0,
    explanation: "URI è la categoria generale; URL specifica posizione e meccanismo di accesso, URN fornisce un nome unico e persistente indipendente dalla posizione."
  },
  {
    id: 24,
    section: "mcq",
    topic: "URI, URL e URN",
    type: "multi",
    question: "Quali affermazioni sui concetti di URN e URL sono corrette?",
    options: [
      "Un URL identifica una risorsa tramite un nome unico e persistente",
      "Un URL identifica una risorsa specificando il suo meccanismo di accesso, come la sua posizione in rete",
      "Un URN e un URL sono sinonimi e possono essere usati indistintamente",
      "Un URL è più simile a un codice fiscale, mentre un URN è più simile a un indirizzo di casa",
      "Un URN rimane valido anche se la risorsa diventa non disponibile o cessa di esistere"
    ],
    correctIndices: [1, 4],
    explanation: "L'URL indica come/dove accedere alla risorsa (come un indirizzo di casa), mentre l'URN è un nome persistente (come un codice fiscale) che resta valido anche se la risorsa non è più disponibile."
  },
  {
    id: 25,
    section: "mcq",
    topic: "Storia del Web",
    type: "mcq",
    question: "Tim Berners-Lee ha realizzato il Web combinando ipertesto e Internet. Come si può rappresentare un ipertesto?",
    options: [
      "Come un albero con un'unica radice, in cui ogni pagina ha un solo genitore",
      "Come un grafo in cui i documenti sono i nodi e i link monodirezionali sono gli archi",
      "Come una tabella di un database relazionale centralizzato",
      "Come una sequenza lineare di pagine da leggere in ordine"
    ],
    correctIndex: 1,
    explanation: "Un ipertesto è modellato come un grafo orientato: i documenti sono i nodi e i collegamenti ipertestuali (hyperlink) sono gli archi monodirezionali."
  },
  {
    id: 26,
    section: "mcq",
    topic: "Storia del Web",
    type: "multi",
    question: "Quale/i delle seguenti affermazioni è/sono corretta/e?",
    options: [
      "Tim Berners-Lee ha inventato il World Wide Web nel 1989 al CERN",
      "Il primo browser web si chiamava Netscape",
      "Il linguaggio PHP fu sviluppato da Tim Berners-Lee per rendere le pagine web dinamiche",
      "ARPANET fu la prima rete a commutazione di pacchetto sviluppata nel 1969"
    ],
    correctIndices: [0, 3],
    explanation: "Il WWW fu inventato da Tim Berners-Lee nel 1989 al CERN e ARPANET nacque nel 1969. Il primo browser si chiamava WorldWideWeb (poi Nexus) e PHP fu creato da Rasmus Lerdorf."
  },
  {
    id: 27,
    section: "mcq",
    topic: "Storia del Web",
    type: "multi",
    question: "Quale/i delle seguenti affermazioni sul World Wide Web è/sono corretta/e?",
    options: [
      "È stato inventato da Tim Berners-Lee nel 1989 al CERN",
      "È sinonimo di Internet, indicando la stessa infrastruttura di rete",
      "Si basa sul modello client-server per la distribuzione di ipertesti",
      "Richiede obbligatoriamente l'uso del linguaggio JavaScript per funzionare"
    ],
    correctIndices: [0, 2],
    explanation: "Il WWW è un servizio applicativo basato sul modello client-server che gira sopra Internet (non è sinonimo di Internet) e funziona anche con solo HTML, senza JavaScript."
  },
  {
    id: 28,
    section: "mcq",
    topic: "Architettura 3-Tier",
    type: "mcq",
    question: "Nell'architettura a 3 livelli, che cosa si intende per «collasso verso il basso»?",
    options: [
      "La logica applicativa viene spostata nel database (per esempio con stored procedure) eliminando il livello intermedio",
      "La logica applicativa viene eseguita nel browser dell'utente, come in una SPA",
      "Il web server viene eliminato e il browser parla direttamente con l'utente",
      "Il database viene replicato su più macchine per reggere il carico"
    ],
    correctIndex: 0,
    explanation: "Nel collasso verso il basso la logica applicativa scende nel Data Tier (es. stored procedure nel DBMS); il collasso verso l'alto invece la sposta nel browser (SPA)."
  },
  {
    id: 29,
    section: "mcq",
    topic: "HTTP e Stato",
    type: "mcq",
    question: "Un utente aggiunge tre prodotti al carrello di un e-commerce e poi continua a navigare tra le pagine del sito. In quale scope il server deve conservare il carrello?",
    options: [
      "Request scope: il carrello vale solo per la richiesta HTTP in cui è stato creato",
      "Session scope: il carrello è associato a quel singolo utente e sopravvive tra una richiesta e l'altra, grazie a un cookie di sessione",
      "Application scope: il carrello è condiviso da tutti gli utenti dell'applicazione",
      "Nel codice HTML della pagina, che il browser rimanda al server a ogni clic"
    ],
    correctIndex: 1,
    explanation: "Il carrello appartiene al singolo utente e deve persistere tra più richieste HTTP: va quindi mantenuto nel Session scope."
  },
  {
    id: 30,
    section: "mcq",
    topic: "Eventi e AJAX",
    type: "mcq",
    question: "In un form tradizionale (senza AJAX), scegliere una provincia da una tendina aggiorna l'elenco dei comuni ricaricando l'intera pagina. Perché?",
    options: [
      "Perché è un evento locale, gestito dal browser modificando il DOM",
      "Perché è un evento remoto: servono dati dal server e, senza comunicazione asincrona, il form viene reinviato (postback) e la pagina ricaricata",
      "Perché i fogli di stile CSS vanno ricaricati a ogni modifica della pagina",
      "Perché i cookie scadono a ogni selezione"
    ],
    correctIndex: 1,
    explanation: "Recuperare i comuni della provincia richiede dati dal server (evento remoto); senza AJAX, l'interazione avviene tramite postback con ricaricamento completo della pagina."
  },
  {
    id: 31,
    section: "mcq",
    topic: "SEO e GEO",
    type: "mcq",
    question: "In che cosa la GEO (Generative Engine Optimization) si differenzia dalla SEO classica?",
    options: [
      "Nella GEO non servono più indicizzazione e velocità del sito",
      "Nella GEO la scelta avviene dentro la risposta generata: il modello recupera e confronta più fonti e decide quali citare",
      "Nella GEO l'utente sceglie il link da aprire in una lista ordinata",
      "La GEO riguarda solo gli annunci a pagamento nei motori di ricerca"
    ],
    correctIndex: 1,
    explanation: "Nella SEO classica l'utente sceglie da una lista di link; nella GEO il motore generativo sintetizza più fonti e decide quali citare direttamente nella risposta."
  },
  {
    id: 32,
    section: "mcq",
    topic: "Sicurezza Web",
    type: "mcq",
    question: "Perché l'autenticazione HTTP Basic non è sicura se il sito usa HTTP invece di HTTPS?",
    options: [
      "Perché username e password sono codificati in Base64, che si decodifica immediatamente: viaggiano di fatto in chiaro",
      "Perché la password viene cifrata con una chiave pubblica che chiunque può conoscere",
      "Perché HTTP Basic funziona solo con il metodo GET e quindi mette la password nell'URL",
      "Perché il server salva la password in un cookie leggibile da altri siti"
    ],
    correctIndex: 0,
    explanation: "Base64 è una semplice codifica reversibile, non cifratura: senza HTTPS chi intercetta il traffico legge subito username e password."
  },
  {
    id: 33,
    section: "mcq",
    topic: "React",
    type: "mcq",
    question: "Che cosa significa «One-Way Data Flow» in React?",
    options: [
      "I dati scorrono dal componente genitore ai figli tramite le props, e il figlio non può modificarle",
      "Un componente figlio può modificare direttamente lo state del genitore",
      "I dati passano dal DOM reale al Virtual DOM e mai il contrario",
      "I dati possono viaggiare solo dal server al client e non viceversa"
    ],
    correctIndex: 0,
    explanation: "In React il flusso dati è unidirezionale: dal padre verso i figli tramite props in sola lettura (eventuali aggiornamenti risalgono tramite callback)."
  },
  {
    id: 34,
    section: "mcq",
    topic: "JavaScript e Sicurezza",
    type: "mcq",
    question: "Per convertire in oggetto JavaScript una stringa JSON ricevuta dal server si usa JSON.parse() e non eval(). Perché?",
    options: [
      "Perché eval() è più lento ma per il resto equivalente",
      "Perché JSON.parse() converte anche le funzioni contenute nella stringa",
      "Perché eval() esegue qualsiasi codice JavaScript contenuto nella stringa, esponendo la pagina a code injection; JSON.parse() accetta solo dati JSON validi",
      "Perché eval() non esiste più nei browser moderni"
    ],
    correctIndex: 2,
    explanation: "eval() valuta ed esegue codice JavaScript arbitrario, creando gravi vulnerabilità di code injection/XSS; JSON.parse() effettua solo il parsing di dati JSON."
  },
  {
    id: 35,
    section: "mcq",
    topic: "HTTP e REST",
    type: "multi",
    question: "Quali dei seguenti sono metodi HTTP idempotenti?",
    options: [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    correctIndices: [0, 2, 3],
    explanation: "GET, PUT e DELETE sono idempotenti (ripetendoli si ottiene lo stesso stato sul server); POST non è idempotente perché ogni chiamata può creare una nuova risorsa."
  },
  {
    id: 36,
    section: "mcq",
    topic: "HTTP e REST",
    type: "mcq",
    question: "Quale/i dei seguenti è/sono un metodo HTTP idempotente e sicuro (safe), utilizzato tipicamente per richiedere risorse?",
    options: [
      "POST",
      "PUT",
      "DELETE",
      "GET"
    ],
    correctIndex: 3,
    explanation: "GET è sia idempotente sia safe (non modifica lo stato della risorsa sul server)."
  },
  {
    id: 37,
    section: "mcq",
    topic: "API REST",
    type: "mcq",
    question: "Quale metodo HTTP viene utilizzato nelle API REST per effettuare aggiornamenti parziali su una risorsa?",
    options: [
      "GET",
      "PATCH",
      "POST",
      "PUT"
    ],
    correctIndex: 1,
    explanation: "PATCH applica modifiche parziali a una risorsa, mentre PUT sostituisce l'intera rappresentazione della risorsa."
  },
  {
    id: 38,
    section: "mcq",
    topic: "API REST",
    type: "mcq",
    question: "Cosa restituisce un'API REST quando una risorsa non è trovata?",
    options: [
      "200 OK",
      "404 Not Found",
      "500 Internal Server Error",
      "201 Not Created"
    ],
    correctIndex: 1,
    explanation: "Lo status code HTTP standard per una risorsa inesistente è 404 Not Found."
  },
  {
    id: 39,
    section: "mcq",
    topic: "API REST",
    type: "mcq",
    question: "Qual è il formato più comunemente utilizzato per scambiare dati nelle API REST?",
    options: [
      "XML",
      "HTML",
      "JSON",
      "CSV"
    ],
    correctIndex: 2,
    explanation: "JSON (JavaScript Object Notation) è il formato più diffuso nelle API REST per leggerezza, leggibilità e supporto nativo in JavaScript."
  },
  {
    id: 40,
    section: "mcq",
    topic: "API REST e Sicurezza",
    type: "multi",
    question: "Quali delle seguenti sono buone pratiche di sicurezza per le API REST?",
    options: [
      "Utilizzare HTTPS per crittografare la trasmissione",
      "Memorizzare le credenziali in chiaro nel codice frontend",
      "Implementare rate limiting per prevenire abusi",
      "Convalidare e sanificare tutti gli input dagli utenti",
      "Esporre tutte le informazioni sensibili nei messaggi d'errore per facilitare il debug"
    ],
    correctIndices: [0, 2, 3],
    explanation: "HTTPS, rate limiting e validazione/sanificazione degli input sono pratiche essenziali; credenziali in chiaro nel frontend ed errori verbosi con dati sensibili sono gravi vulnerabilità."
  },
  {
    id: 41,
    section: "mcq",
    topic: "Protocollo HTTP",
    type: "multi",
    question: "In HTTP/1.0, quale delle seguenti caratteristiche era presente?",
    options: [
      "Connessioni persistenti tra le richieste",
      "One-shot: una richiesta per connessione, poi chiusura",
      "Multiplexing dei flussi",
      "Compressione automatica degli header",
      "Protocollo stateless per ogni richiesta"
    ],
    correctIndices: [1, 4],
    explanation: "HTTP/1.0 era stateless e one-shot (una connessione TCP per ogni richiesta). Connessioni persistenti arrivano in HTTP/1.1; multiplexing e compressione header in HTTP/2."
  },
  {
    id: 42,
    section: "mcq",
    topic: "Protocollo HTTP",
    type: "multi",
    question: "Quali sono le caratteristiche di HTTP/2?",
    options: [
      "Multiplexing",
      "Connessioni persistenti",
      "Compressione degli header",
      "Server push",
      "Utilizzo di QUIC"
    ],
    correctIndices: [0, 1, 2, 3],
    explanation: "HTTP/2 supporta multiplexing, connessioni persistenti, compressione degli header (HPACK) e server push, ma usa ancora TCP. QUIC è introdotto in HTTP/3."
  },
  {
    id: 43,
    section: "mcq",
    topic: "Protocollo HTTP",
    type: "multi",
    question: "Quali delle seguenti versioni di HTTP supportano il multiplexing?",
    options: [
      "HTTP/1.0",
      "HTTP/1.1",
      "HTTP/2",
      "HTTP/3"
    ],
    correctIndices: [2, 3],
    explanation: "Il multiplexing è stato introdotto con HTTP/2 (su TCP) e mantenuto/migliorato in HTTP/3 (su QUIC/UDP)."
  },
  {
    id: 44,
    section: "mcq",
    topic: "Reti e TCP/IP",
    type: "multi",
    question: "Quali livelli fanno parte dello stack TCP/IP?",
    options: [
      "Accesso alla rete",
      "Trasporto",
      "Sicurezza",
      "Applicazione",
      "Dati"
    ],
    correctIndices: [0, 1, 3],
    explanation: "I 4 livelli dello stack TCP/IP sono: Accesso alla rete, Internet (non presente tra le opzioni), Trasporto e Applicazione."
  },
  {
    id: 45,
    section: "mcq",
    topic: "HTML5",
    type: "multi",
    question: "In HTML5, quali elementi sono considerati elementi di blocco?",
    options: [
      "<span>",
      "<div>",
      "<p>",
      "<a>",
      "<h1>"
    ],
    correctIndices: [1, 2, 4],
    explanation: "<div>, <p> e <h1> sono elementi di blocco (occupano tutta la larghezza disponibile andando a capo); <span> e <a> sono elementi inline."
  },
  {
    id: 46,
    section: "mcq",
    topic: "HTML5",
    type: "multi",
    question: "Quali dei seguenti sono elementi inline in HTML?",
    options: [
      "<span>",
      "<div>",
      "<a>",
      "<p>"
    ],
    correctIndices: [0, 2],
    explanation: "<span> e <a> sono elementi inline; <div> e <p> sono elementi di blocco."
  },
  {
    id: 47,
    section: "mcq",
    topic: "HTML5",
    type: "mcq",
    question: "In HTML5, quale elemento viene utilizzato per definire un'intestazione o una sezione introduttiva per il suo elemento antenato più vicino?",
    options: [
      "<section>",
      "<head>",
      "<header>",
      "<h1>"
    ],
    correctIndex: 2,
    explanation: "<header> rappresenta il contenuto introduttivo o di navigazione della pagina o della sezione antenata più vicina (<head> contiene invece i metadati del documento)."
  },
  {
    id: 48,
    section: "mcq",
    topic: "HTML5",
    type: "mcq",
    question: "Quale attributo caratterizza un'àncora di origine in HTML?",
    options: [
      "name",
      "id",
      "href",
      "class"
    ],
    correctIndex: 2,
    explanation: "L'attributo href (Hypertext Reference) definisce la destinazione del link in un'àncora di origine (<a href=\"...\">)."
  },
  {
    id: 49,
    section: "mcq",
    topic: "HTML5 Form",
    type: "multi",
    question: "Quali elementi di controllo possono essere presenti in un form HTML?",
    options: [
      "Checkbox (caselle di spunta)",
      "Anchor (<a>)",
      "Radio button (bottoni mutuamente esclusivi)",
      "Lista di selezione (lista di opzioni)",
      "Paragrafi (<p>)",
      "Caselle di inserimento di testo"
    ],
    correctIndices: [0, 2, 3, 5],
    explanation: "Checkbox, radio button, liste di selezione (<select>) e caselle di testo (<input>, <textarea>) sono controlli di form; <a> e <p> sono normali elementi HTML."
  },
  {
    id: 50,
    section: "mcq",
    topic: "HTML5 Form",
    type: "multi",
    question: "Quali di questi tag HTML sono usati nei form?",
    options: [
      "<textarea>",
      "<select>",
      "<audio>",
      "<section>"
    ],
    correctIndices: [0, 1],
    explanation: "<textarea> (area di testo multilinea) e <select> (menu a tendina) sono tag specifici dei form HTML."
  },
  {
    id: 51,
    section: "mcq",
    topic: "HTML5 Canvas",
    type: "multi",
    question: "Seleziona tutte le affermazioni corrette sul tag <canvas>.",
    options: [
      "Il tag <canvas> permette di disegnare e manipolare immagini bidimensionali tramite JavaScript",
      "Il tag <canvas> mostra automaticamente un'area di disegno predefinita senza bisogno di codice aggiuntivo",
      "Le dimensioni del <canvas> sono fisse",
      "Le coordinate (0,0) corrispondono all’angolo in basso a destra dell’area di disegno",
      "Il tag <canvas> è una tela vuota che richiede JavaScript per mostrare contenuti grafici"
    ],
    correctIndices: [0, 4],
    explanation: "<canvas> è una tela vuota ridimensionabile le cui coordinate (0,0) partono dall'angolo in alto a sinistra; per disegnarci occorre JavaScript."
  },
  {
    id: 52,
    section: "mcq",
    topic: "CSS",
    type: "multi",
    question: "Quali delle seguenti proprietà CSS fanno parte del box model?",
    options: [
      "font-size",
      "padding",
      "border",
      "margin"
    ],
    correctIndices: [1, 2, 3],
    explanation: "Il box model CSS comprende content, padding, border e margin; font-size è una proprietà tipografica."
  },
  {
    id: 53,
    section: "mcq",
    topic: "CSS",
    type: "multi",
    question: "Quali sono i vantaggi principali dell'uso di CSS esterni rispetto a stili inline?",
    options: [
      "Maggiore sicurezza contro attacchi XSS",
      "Separazione tra contenuto e presentazione",
      "Miglioramento delle prestazioni di rete grazie alla compressione",
      "Riusabilità degli stili su più pagine"
    ],
    correctIndices: [1, 3],
    explanation: "I CSS esterni separano contenuto (HTML) e presentazione (CSS) e permettono di riutilizzare lo stesso foglio di stile su più pagine."
  },
  {
    id: 54,
    section: "mcq",
    topic: "CSS",
    type: "multi",
    question: "Cosa significa il concetto di ereditarietà nei CSS?",
    options: [
      "Un blocco interno può ridefinire gli stili ereditati da un blocco esterno",
      "L'ereditarietà permette ad alcuni stili di propagarsi lungo la gerarchia degli elementi HTML",
      "Le proprietà relative al box model (come margin, padding e border) vengono sempre ereditate dagli elementi figli",
      "L'ereditarietà nei CSS è simile a quella nei linguaggi a oggetti, tutte le proprietà sono ereditabili"
    ],
    correctIndices: [0, 1],
    explanation: "Solo alcune proprietà (es. color, font-family) si propagano lungo la gerarchia DOM e possono essere ridefinite dai figli; le proprietà del box model non si ereditano."
  },
  {
    id: 55,
    section: "mcq",
    topic: "HTML, CSS e JS",
    type: "multi",
    question: "Seleziona TUTTE le affermazioni vere.",
    options: [
      "CSS è utilizzato per definire l'aspetto e la presentazione della pagina web",
      "JavaScript è un framework che consente di aggiungere interattività alla pagina web",
      "CSS definisce la struttura della pagina web",
      "HTML è il linguaggio di markup utilizzato per strutturare il contenuto di una pagina web",
      "JavaScript definisce lo stile e il layout di pagine web"
    ],
    correctIndices: [0, 3],
    explanation: "HTML struttura il contenuto, CSS definisce la presentazione e JavaScript è un linguaggio di programmazione (non un framework) per l'interattività."
  },
  {
    id: 56,
    section: "mcq",
    topic: "Linguaggi Web",
    type: "multi",
    question: "Quali caratteristiche sono tipiche dei linguaggi dichiarativi?",
    options: [
      "Specificano il \"cosa\" e non il \"come\"",
      "Usano istruzioni sequenziali",
      "Sono orientati al risultato",
      "Gestiscono direttamente la memoria"
    ],
    correctIndices: [0, 2],
    explanation: "I linguaggi dichiarativi (come HTML, CSS, SQL) descrivono il risultato desiderato (il \"cosa\"), non la sequenza passo-passo di istruzioni (il \"come\")."
  },
  {
    id: 57,
    section: "mcq",
    topic: "Web Dinamico",
    type: "multi",
    question: "Quali delle seguenti sono tecnologie lato server per il web dinamico?",
    options: [
      "JavaScript nel browser",
      "PHP",
      "Python con Flask",
      "CSS"
    ],
    correctIndices: [1, 2],
    explanation: "PHP e Python con Flask girano sul server per generare risposte dinamiche; JavaScript nel browser e CSS sono tecnologie lato client."
  },
  {
    id: 58,
    section: "mcq",
    topic: "JavaScript",
    type: "multi",
    question: "In JavaScript, quali delle seguenti affermazioni sulle funzioni sono corrette?",
    options: [
      "Sono oggetti di prima classe (possono essere assegnate a variabili)",
      "Possono essere definite solo con la sintassi function nome() {}",
      "Possono essere passate come argomenti ad altre funzioni",
      "Non possono restituire altre funzioni"
    ],
    correctIndices: [0, 2],
    explanation: "In JavaScript le funzioni sono first-class citizens: possono essere assegnate a variabili, passate come argomenti e restituite da altre funzioni (e definite anche come arrow function o function expression)."
  },
  {
    id: 59,
    section: "mcq",
    topic: "JavaScript",
    type: "multi",
    question: "Seleziona TUTTI i casi in cui JavaScript è suggerito.",
    options: [
      "Applicazioni Desktop",
      "Applicazioni Mobili: per creare app cross-platform con framework come React Native",
      "Giochi: con HTML5 e librerie grafiche come EaseJS",
      "Applicazioni per Sistemi Integrati: per il controllo di hardware embedded",
      "Applicazioni Web: per creare applicazioni con interfacce dinamiche"
    ],
    correctIndices: [0, 1, 2, 4],
    explanation: "JavaScript è usato per Web, Mobile (React Native), Desktop (es. Electron) e Giochi HTML5; per sistemi embedded a basso livello si preferiscono linguaggi come C/C++."
  },
  {
    id: 60,
    section: "mcq",
    topic: "JavaScript",
    type: "multi",
    question: "Quali sono esempi di eventi in JavaScript?",
    options: [
      "onClick",
      "onUpdate",
      "onSubmit",
      "onCompute"
    ],
    correctIndices: [0, 2],
    explanation: "onClick e onSubmit sono eventi standard del DOM/HTML; onUpdate e onCompute non sono eventi DOM standard."
  },
  {
    id: 61,
    section: "mcq",
    topic: "AJAX",
    type: "multi",
    question: "Quali caratteristiche definiscono AJAX?",
    options: [
      "Comunicazione sincrona tra client e server",
      "Aggiornamento parziale della pagina senza ricaricamento completo",
      "Uso dell'oggetto XMLHttpRequest o Fetch API",
      "Esclusivo utilizzo del formato XML per lo scambio dati",
      "Comunicazione asincrona tra client e server"
    ],
    correctIndices: [1, 2, 4],
    explanation: "AJAX si basa su comunicazione asincrona tramite XMLHttpRequest o Fetch API per aggiornare parzialmente la pagina; oggi usa soprattutto JSON, non solo XML."
  },
  {
    id: 62,
    section: "mcq",
    topic: "AJAX",
    type: "multi",
    question: "Nel contesto di AJAX, quale è il ruolo principale di XMLHttpRequest?",
    options: [
      "Consente richieste asincrone al server senza ricaricare la pagina",
      "Sostituisce completamente il linguaggio JavaScript",
      "Crittografa automaticamente i dati inviati",
      "Gestisce la visualizzazione del DOM",
      "Permette la comunicazione client-server in background"
    ],
    correctIndices: [0, 4],
    explanation: "XMLHttpRequest permette a JavaScript di effettuare richieste HTTP asincrone in background senza ricaricare la pagina."
  },
  {
    id: 63,
    section: "mcq",
    topic: "AJAX",
    type: "multi",
    question: "Quali metodi sono disponibili sull’oggetto XMLHttpRequest (lista ristretta comune a tutti i browser)?",
    options: [
      "open()",
      "get()",
      "send()",
      "fetch()"
    ],
    correctIndices: [0, 2],
    explanation: "I metodi fondamentali di XMLHttpRequest sono open() (configura metodo e URL) e send() (invia la richiesta)."
  },
  {
    id: 64,
    section: "mcq",
    topic: "AJAX",
    type: "multi",
    question: "Quali sono i principali formati di scambio dati supportati da AJAX?",
    options: [
      "JSON",
      "CSV",
      "XML",
      "DOCX"
    ],
    correctIndices: [0, 2],
    explanation: "JSON e XML sono i due principali formati strutturati di scambio dati in AJAX."
  },
  {
    id: 65,
    section: "mcq",
    topic: "Sessioni e Cookie",
    type: "multi",
    question: "Seleziona tutte le affermazioni corrette riguardo ai cookie.",
    options: [
      "I cookie sono memorizzati solo sul server e non visibili al client",
      "I cookie permettono di mantenere lo stato nelle interazioni HTTP stateless",
      "Un cookie è un piccolo file di dati inviato dal server e memorizzato nel browser client",
      "I cookie possono memorizzare solo testo e numeri"
    ],
    correctIndices: [1, 2],
    explanation: "Un cookie è inviato dal server e salvato nel browser client per mantenere lo stato sopra il protocollo stateless HTTP."
  },
  {
    id: 66,
    section: "mcq",
    topic: "UX e Sessioni",
    type: "multi",
    question: "In che modo il concetto di \"conversazione\" può essere utilizzato nelle applicazioni web per migliorare l’esperienza utente?",
    options: [
      "Permette di gestire il passaggio tra le pagine come un flusso continuo e coerente",
      "Permette all’utente di interagire soltanto in modo indipendente con ogni singola pagina",
      "Definisce le interfacce di input/output che facilitano la comunicazione tra utente e sistema",
      "Fa uso della sessione per progettare percorsi di interazione che guidano l’utente verso un obiettivo",
      "Rende ogni pagina isolata per evitare confusione durante la navigazione",
      "Migliora la comunicazione tra server e database"
    ],
    correctIndices: [0, 2, 3],
    explanation: "La conversazione usa la sessione e interfacce di I/O coerenti per guidare l'utente in un flusso continuo tra più pagine verso il proprio obiettivo."
  },
  {
    id: 67,
    section: "mcq",
    topic: "Web Framework e MVC",
    type: "mcq",
    question: "In un'architettura MVC (Model-View-Controller) tipica di molti Web Framework, quale componente è principalmente responsabile della gestione della logica di business e dell'accesso ai dati?",
    options: [
      "Model (Modello)",
      "View (Vista)",
      "Controller",
      "Router"
    ],
    correctIndex: 0,
    explanation: "Il Model gestisce i dati, l'accesso al database e le regole di business; la View cura la presentazione e il Controller coordina le richieste."
  },
  {
    id: 68,
    section: "mcq",
    topic: "Web Framework",
    type: "multi",
    question: "Quali sono i vantaggi dell'uso di un Web Framework?",
    options: [
      "Elimina completamente la necessità di scrivere codice personalizzato",
      "Fornisce strutture e convenzioni che accelerano lo sviluppo",
      "Riduce la sicurezza dell'applicazione per semplificare il deployment",
      "Favorisce l'organizzazione del codice secondo pattern collaudati (es. MVC)"
    ],
    correctIndices: [1, 3],
    explanation: "Un Web Framework accelera lo sviluppo tramite convenzioni pronte all'uso e promuove pattern architetturali consolidati come MVC."
  },
  {
    id: 69,
    section: "mcq",
    topic: "Web Framework (Flask)",
    type: "multi",
    question: "In Flask, quale è il ruolo di Jinja2?",
    options: [
      "È un database relazionale",
      "È una libreria per la validazione dei dati",
      "Consente di definire route dinamiche",
      "È un motore di template che genera HTML dinamicamente",
      "Permette di separare la logica dalla presentazione"
    ],
    correctIndices: [3, 4],
    explanation: "Jinja2 è il template engine di Flask: genera pagine HTML dinamiche mantenendo separata la logica applicativa dalla presentazione."
  },
  {
    id: 70,
    section: "mcq",
    topic: "React",
    type: "multi",
    question: "Quali delle seguenti affermazioni sul Virtual DOM di React sono corrette?",
    options: [
      "Sostituisce completamente il DOM reale, eliminando la necessità di interagire con le API del browser",
      "È una copia esatta del DOM reale gestita direttamente dal browser per migliorare le prestazioni di rendering",
      "Attraverso il processo di reconciliation, React confronta il Virtual DOM con il DOM reale e applica solo le modifiche necessarie",
      "È una rappresentazione semplificata del DOM reale mantenuta in memoria da React per ottimizzare gli aggiornamenti"
    ],
    correctIndices: [2, 3],
    explanation: "Il Virtual DOM è una rappresentazione leggera in memoria gestita da React (non dal browser) che tramite reconciliation minimizza gli aggiornamenti sul DOM reale."
  },
  {
    id: 71,
    section: "mcq",
    topic: "React",
    type: "mcq",
    question: "In React, qual è il ruolo del metodo render nei componenti di tipo \"class\"?",
    options: [
      "Creare il Virtual DOM",
      "Definire cosa deve essere visualizzato sullo schermo",
      "Aggiornare il DOM reale",
      "Gestire gli eventi utente"
    ],
    correctIndex: 1,
    explanation: "Nei class component di React, render() restituisce gli elementi JSX che descrivono ciò che deve essere visualizzato sullo schermo."
  },
  {
    id: 72,
    section: "mcq",
    topic: "SEO",
    type: "mcq",
    question: "Cosa si intende per \"crawling\" in SEO?",
    options: [
      "Il processo di indicizzazione delle pagine",
      "La scoperta delle pagine web da parte dei motori di ricerca",
      "L'ottimizzazione delle parole chiave",
      "La creazione di backlink"
    ],
    correctIndex: 1,
    explanation: "Il crawling è la fase in cui i bot (crawler/spider) esplorano il Web seguendo i link per scoprire pagine nuove o aggiornate."
  },
  {
    id: 73,
    section: "mcq",
    topic: "SEO",
    type: "mcq",
    question: "Quali sono i tre criteri principali da considerare nella selezione di keyword per una strategia SEO efficace?",
    options: [
      "Rilevanza, costo per click, tendenze stagionali",
      "Lunghezza della parola chiave, difficoltà grammaticale, costo per click",
      "Rilevanza, bassa competizione, buon volume di ricerca",
      "Numero di backlink, autorità di dominio, utilizzo di Ahrefs o SEMrush"
    ],
    correctIndex: 2,
    explanation: "Una buona scelta di keyword bilancia rilevanza rispetto all'intento di ricerca, basso livello di competizione e adeguato volume di ricerca."
  },
  {
    id: 74,
    section: "mcq",
    topic: "Semantic Web",
    type: "mcq",
    question: "Qual è l'obiettivo principale del Semantic Web?",
    options: [
      "Creare pagine web statiche",
      "Favorire la condivisione di immagini",
      "Aggiungere un significato ai dati per una migliore interoperabilità",
      "Aumentare la velocità del browser"
    ],
    correctIndex: 2,
    explanation: "Il Semantic Web arricchisce i dati sul Web con semantica esplicita leggibile dalle macchine, migliorando interoperabilità e automazione."
  },
  {
    id: 75,
    section: "mcq",
    topic: "Semantic Web",
    type: "mcq",
    question: "Cosa descrive il concetto di \"Linked Data\" nel Semantic Web?",
    options: [
      "Collegamenti ipertestuali tra documenti HTML",
      "Un metodo per comprimere i dati nei database",
      "Un insieme di principi per pubblicare e collegare dati strutturati sul web, in modo che possano essere interpretati dalle macchine",
      "Un protocollo per la sincronizzazione dei dati tra server"
    ],
    correctIndex: 2,
    explanation: "Linked Data definisce le best practice per pubblicare e collegare dati strutturati sul Web in formato machine-readable."
  },
  {
    id: 76,
    section: "mcq",
    topic: "Semantic Web",
    type: "mcq",
    noShuffle: true,
    question: "Quali sono i principi dei Linked Data?",
    options: [
      "Usare URI per identificare le risorse",
      "Usare HTTP per dereferenziare le URI",
      "Fornire informazioni utili quando si accede a una URI",
      "Includere link ad altre URI per scoprire più dati",
      "Tutte le precedenti"
    ],
    correctIndex: 4,
    explanation: "Tutti e quattro sono i principi fondamentali dei Linked Data formulati da Tim Berners-Lee."
  },
  {
    id: 77,
    section: "mcq",
    topic: "Semantic Web",
    type: "mcq",
    question: "RDF (Resource Description Framework) rappresenta le informazioni come:",
    options: [
      "Triple soggetto-predicato-oggetto",
      "Tabelle relazionali",
      "Alberi gerarchici",
      "Documenti XML non strutturati"
    ],
    correctIndex: 0,
    explanation: "Il modello dati di RDF si basa su triple (soggetto, predicato, oggetto) che formano un grafo di conoscenza."
  },
  {
    id: 78,
    section: "mcq",
    topic: "Semantic Web",
    type: "multi",
    question: "Quali delle seguenti tecnologie sono usate nel Semantic Web?",
    options: [
      "OWL",
      "XML",
      "SQL",
      "SPARQL"
    ],
    correctIndices: [0, 1, 3],
    explanation: "OWL (ontologie), XML (sintassi/serializzazione) e SPARQL (linguaggio di query su RDF) sono tecnologie del Semantic Web; SQL è per database relazionali."
  },
  {
    id: 79,
    section: "mcq",
    topic: "Semantic Web",
    type: "multi",
    question: "Seleziona i principali standard utilizzati nel Semantic Web per rappresentare i dati.",
    options: [
      "JSON-LD",
      "FTP",
      "OWL",
      "SQL",
      "RDF"
    ],
    correctIndices: [0, 2, 4],
    explanation: "RDF, OWL e JSON-LD sono standard chiave per rappresentare dati e ontologie nel Semantic Web."
  },

  // =========================================================================
  // PARTE 3A: COLLEGAMENTI (80–85, ovvero #1–#6)
  // =========================================================================
  {
    id: 80,
    section: "interactive",
    topic: "Protocollo HTTP",
    type: "matching",
    question: "Versioni di HTTP: associa ogni versione di HTTP alla sua caratteristica principale (una caratteristica non va usata).",
    choices: [
      "Basato su QUIC (sopra UDP): stream indipendenti, senza head-of-line blocking a livello di trasporto",
      "Una connessione TCP per ogni richiesta, chiusa dopo la risposta (one-shot)",
      "Multiplexing su una sola connessione TCP, compressione degli header, server push",
      "Connessioni persistenti e pipelining",
      "Rende HTTP un protocollo stateful, che ricorda le richieste precedenti"
    ],
    pairs: [
      { prompt: "HTTP/1.0", answerIndex: 1 },
      { prompt: "HTTP/1.1", answerIndex: 3 },
      { prompt: "HTTP/2", answerIndex: 2 },
      { prompt: "HTTP/3", answerIndex: 0 }
    ],
    explanation: "HTTP/1.0 → one-shot; HTTP/1.1 → connessioni persistenti e pipelining; HTTP/2 → multiplexing su TCP, compressione header e server push; HTTP/3 → QUIC su UDP. Distrattore non usato: HTTP resta sempre stateless."
  },
  {
    id: 81,
    section: "interactive",
    topic: "Web Framework e MVC",
    type: "matching",
    question: "Architettura MVC: associa ciascun componente alla descrizione corretta del suo ruolo principale (una descrizione non va usata).",
    choices: [
      "Gestisce le interazioni dell’utente, elabora l’input e coordina le azioni tra gli altri componenti.",
      "Contiene la logica di accesso e gestione dei dati, nonché le regole aziendali.",
      "Definisce concetti, relazioni e proprietà all’interno del dominio.",
      "Visualizza i dati all’utente e rappresenta l’interfaccia grafica, senza logica di business."
    ],
    pairs: [
      { prompt: "Model", answerIndex: 1 },
      { prompt: "View", answerIndex: 3 },
      { prompt: "Controller", answerIndex: 0 }
    ],
    explanation: "Model → dati e regole aziendali; View → interfaccia grafica senza logica di business; Controller → gestione input e coordinamento. La descrizione scartata riguarda un'ontologia."
  },
  {
    id: 82,
    section: "interactive",
    topic: "URI, URL e URN",
    type: "matching",
    question: "URL, URN, URI: associa ciascun concetto alla sua definizione corretta.",
    choices: [
      "Identificatore universale di una risorsa (categoria generale)",
      "Specifica come raggiungere una risorsa (es. http://example.com)",
      "Identifica una risorsa indipendentemente dalla sua posizione (es. urn:isbn:0451450523)"
    ],
    pairs: [
      { prompt: "URL", answerIndex: 1 },
      { prompt: "URN", answerIndex: 2 },
      { prompt: "URI", answerIndex: 0 }
    ],
    explanation: "URI è la categoria generale; URL specifica come/dove raggiungere la risorsa; URN la identifica indipendentemente dalla posizione."
  },
  {
    id: 83,
    section: "interactive",
    topic: "Architettura Web",
    type: "matching",
    question: "Modello statico vs Modello dinamico: abbina ciascuna frase al modello corretto.",
    choices: [
      "Modello statico",
      "Modello dinamico"
    ],
    pairs: [
      { prompt: "Nessuna elaborazione lato server se non la consegna dei file", answerIndex: 0 },
      { prompt: "Il server elabora la richiesta, genera pagine e interagisce con database", answerIndex: 1 },
      { prompt: "Il client riceve pagine o dati generati al momento (HTML o JSON)", answerIndex: 1 },
      { prompt: "Il client (browser) scarica e visualizza file già pronti (HTML, CSS, JS)", answerIndex: 0 },
      { prompt: "Introduce maggiore flessibilità: i contenuti possono essere aggiornati automaticamente", answerIndex: 1 },
      { prompt: "Aumenta il numero di file da gestire manualmente", answerIndex: 0 }
    ],
    explanation: "Modello statico: consegna file già pronti, nessuna elaborazione server, gestione manuale di più file. Modello dinamico: elaborazione server con DB, generazione al momento e aggiornamento automatico."
  },
  {
    id: 84,
    section: "interactive",
    topic: "Reti e TCP/IP",
    type: "matching",
    question: "Stack TCP/IP: abbina ciascun livello alla sua funzione.",
    choices: [
      "Instradamento dei pacchetti",
      "Supporto per i protocolli come HTTP e FTP",
      "Definizione delle modalità di accesso al mezzo fisico",
      "Controllo della connessione end-to-end"
    ],
    pairs: [
      { prompt: "Livello di accesso alla rete", answerIndex: 2 },
      { prompt: "Livello Internet", answerIndex: 0 },
      { prompt: "Livello Trasporto", answerIndex: 3 },
      { prompt: "Livello Applicazione", answerIndex: 1 }
    ],
    explanation: "Accesso alla rete → mezzo fisico; Internet → instradamento pacchetti (IP); Trasporto → connessione end-to-end (TCP/UDP); Applicazione → protocolli applicativi (HTTP, FTP)."
  },
  {
    id: 85,
    section: "interactive",
    topic: "Evoluzione del Web",
    type: "matching",
    question: "Evoluzione del Web (Web 1.0 – 4.0): abbina le definizioni al modello corretto, tralasciando quella non appropriata.",
    choices: [
      "Un modello di rete locale (LAN) che collega computer tramite switch e cavi Ethernet.",
      "Il World Wide Web è costituito da pagine web statiche collegate tramite hyperlink.",
      "Si concentra sulla collaborazione e condivisione di informazioni online tramite social media, wiki, blog e comunità web.",
      "Connette in tempo reale tutti i dispositivi del mondo reale e virtuale, caratterizzato da intelligenza e apertura, definito anche Web Emotivo.",
      "Conosciuto come Web Semantico, utilizza tecnologie semantiche, basi di dati distribuite, elaborazione del linguaggio naturale e agenti autonomi."
    ],
    pairs: [
      { prompt: "Web 1.0", answerIndex: 1 },
      { prompt: "Web 2.0", answerIndex: 2 },
      { prompt: "Web 3.0", answerIndex: 4 },
      { prompt: "Web 4.0", answerIndex: 3 }
    ],
    explanation: "Web 1.0 = pagine statiche; Web 2.0 = collaborazione/social; Web 3.0 = Web Semantico; Web 4.0 = Web Emotivo/connessione in tempo reale. La definizione LAN è il distrattore."
  },

  // =========================================================================
  // PARTE 3B: ORDINAMENTI (86–88, ovvero #1–#3)
  // =========================================================================
  {
    id: 86,
    section: "interactive",
    topic: "AJAX",
    type: "ordering",
    question: "Ciclo di vita di una richiesta AJAX con XMLHttpRequest: ordina dalla prima all'ultima fase.",
    correctOrder: [
      "Creazione dell'oggetto XMLHttpRequest",
      "Apertura della connessione con open()",
      "Invio della richiesta con send()",
      "Attesa della risposta (stato readyState cambia)",
      "Gestione della risposta tramite callback onreadystatechange"
    ],
    distractors: [],
    explanation: "Prima si istanzia XMLHttpRequest, si configura con open(), si invia con send(), si attende il cambio di readyState e infine si gestisce la risposta in onreadystatechange."
  },
  {
    id: 87,
    section: "interactive",
    topic: "JavaScript",
    type: "ordering",
    question: "Fasi del motore JavaScript: ordina dalla prima all'ultima fase.",
    correctOrder: [
      "Il parser trasforma il codice JavaScript in un Abstract Syntax Tree (AST).",
      "L'interprete esegue il codice.",
      "Il profiler analizza il comportamento del codice e individua le parti da ottimizzare.",
      "Il compilatore compila e ottimizza alcune parti in un codice ottimizzato.",
      "Il codice viene eseguito direttamente dalla macchina."
    ],
    distractors: [],
    explanation: "Pipeline JIT tipica dei motori JS moderni (es. V8): Parsing (AST) → Interprete → Profiler → Compilatore ottimizzante → Esecuzione nativa."
  },
  {
    id: 88,
    section: "interactive",
    topic: "Sviluppo Web",
    type: "ordering",
    question: "Processo di sviluppo di una web application: metti in ordine le 5 fasi corrette (ignora le attività non pertinenti).",
    correctOrder: [
      "Setup dell’ambiente",
      "Creazione del database",
      "Sviluppo della logica di business",
      "Costruzione del Frontend",
      "Test e Debugging"
    ],
    distractors: [
      "Installazione di un sistema operativo",
      "Configurazione della rete"
    ],
    explanation: "Sequenza corretta: Setup dell’ambiente → Creazione del database → Sviluppo della logica di business → Costruzione del Frontend → Test e Debugging. Non pertinenti: Installazione di un sistema operativo e Configurazione della rete."
  }
  ]
};
