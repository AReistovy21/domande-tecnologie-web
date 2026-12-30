window.QUIZ_BANKS = window.QUIZ_BANKS || {};
window.QUIZ_BANKS.ae = {
  id: "ae",
  shortName: "Arch. degli Elaboratori",
  eyebrow: "Architettura degli Elaboratori",
  title: "Raccolta Domande d'Esame",
  storageKey: "ae_quiz_state_v1",
  questions: [
    // =========================================================================
    // CROCETTE UFFICIALI — ESERCITAZIONE PRIMA PARTE (1–14)
    // =========================================================================
    {
      id: 1,
      section: "mcq",
      topic: "Informazione e Shannon",
      type: "mcq",
      question: "A parità di numero di simboli, quando è massima l'entropia di una sorgente?",
      options: [
        "quando i simboli sono equiprobabili",
        "quando un simbolo ha probabilità 1",
        "non dipende dalle probabilità: è sempre il logaritmo del numero di simboli",
        "quando i simboli sono pochi"
      ],
      correctIndex: 0,
      explanation: "L'entropia di Shannon H = −Σ pᵢ log₂(pᵢ) raggiunge il massimo H_max = log₂(N) quando tutti gli N simboli hanno uguale probabilità pᵢ = 1/N."
    },
    {
      id: 2,
      section: "mcq",
      topic: "Reti Sequenziali e FSM",
      type: "mcq",
      question: "Nella rappresentazione di FSM, il diagramma degli stati è:",
      options: [
        "un grafo con tanti archi quanti gli stati e tanti nodi quante le transizioni da uno stato all'altro dovute a variazioni delle uscite",
        "un grafo con tanti nodi quanti gli stati e tanti archi quante le transizioni da uno stato all'altro dovute a variazioni delle uscite",
        "un grafo con tanti archi quanti gli stati e tanti nodi quante le transizioni da uno stato all'altro dovute a cambiamenti degli ingressi",
        "un grafo con tanti nodi quanti gli stati e tanti archi quante le transizioni da uno stato all'altro dovute a cambiamenti degli ingressi"
      ],
      correctIndex: 3,
      explanation: "Nel diagramma degli stati di una FSM i nodi rappresentano gli stati e gli archi orientati rappresentano le transizioni tra stati determinate dagli ingressi."
    },
    {
      id: 3,
      section: "mcq",
      topic: "Introduzione e Von Neumann",
      type: "mcq",
      question: "Che cosa vuol dire che un calcolatore è programmabile?",
      options: [
        "che la funzione che svolge è definita da un programma, e non dal cablaggio dell'hardware",
        "che ha una memoria che si può riscrivere",
        "che può essere riprogrammato solo dal costruttore",
        "che esegue sempre lo stesso programma, scritto in fabbrica"
      ],
      correctIndex: 0,
      explanation: "Un calcolatore general-purpose (architettura di Von Neumann) esegue algoritmi diversi caricando programmi diversi in memoria senza modificare i collegamenti fisici."
    },
    {
      id: 4,
      section: "mcq",
      topic: "Prestazioni",
      type: "mcq",
      question: "Un'applicazione impiega 15 s su un processore. Un nuovo compilatore genera un eseguibile che richiede solo l'80% delle istruzioni di prima, ma usa istruzioni più complesse che fanno salire il CPI medio del 10%. Il processore non cambia. L'applicazione è più veloce? Quanto impiega?",
      options: [
        "sì, 13,20 s",
        "sì, 12,00 s",
        "sì, 10,91 s",
        "no, il processore è lo stesso e la velocità non cambia"
      ],
      correctIndex: 0,
      explanation: "T_CPU = NI · CPI · T_ck. Con T_ck invariato, T_nuovo = 15 · 0,80 · 1,10 = 15 · 0,88 = 13,20 s."
    },
    {
      id: 5,
      section: "mcq",
      topic: "Reti Sequenziali e FSM",
      type: "mcq",
      question: "Si vuole che le uscite di una FSM cambino solo quando cambia lo stato, anche se gli ingressi variano più rapidamente del clock. Quale modello si sceglie?",
      options: [
        "l'automa di Moore",
        "l'automa di Mealy",
        "nessuno dei due: serve una rete asincrona",
        "è indifferente: i due modelli sono equivalenti e si comportano allo stesso modo nel tempo"
      ],
      correctIndex: 0,
      explanation: "Nell'automa di Moore le uscite dipendono esclusivamente dallo stato corrente (che cambia solo sul fronte di clock); in Mealy dipendono anche dagli ingressi istantanei."
    },
    {
      id: 6,
      section: "mcq",
      topic: "Reti Combinatorie",
      type: "mcq",
      question: "Sia data l'espressione combinatoria z = f(A, B, C, D, E) pari a: z = E(C'D' + A'BC) + (B' + C')' + B(DE' + ACD). Quanti sono i mintermini?",
      options: [
        "14",
        "3",
        "5",
        "18"
      ],
      correctIndex: 0,
      explanation: "Per De Morgan (B' + C')' = BC. Sviluppando i 32 possibili casi di (A, B, C, D, E), l'espressione vale 1 esattamente in 14 configurazioni (mintermini)."
    },
    {
      id: 7,
      section: "mcq",
      topic: "ISA RISC-V",
      type: "mcq",
      question: "L'istruzione `jal x1, Proc` si trova all'indirizzo 1000. Quanto vale x1 dopo il salto?",
      options: [
        "1001",
        "1000",
        "l'indirizzo di Proc",
        "1004"
      ],
      correctIndex: 3,
      explanation: "In RISC-V ogni istruzione occupa 4 byte (32 bit): `jal` salva nel registro di link (x1) l'indirizzo di ritorno PC + 4 = 1004."
    },
    {
      id: 8,
      section: "mcq",
      topic: "CPU e ALU",
      type: "mcq",
      question: "Oltre al risultato, che cosa produce la ALU?",
      options: [
        "il contenuto dei registri sorgente",
        "il codice operativo dell'operazione eseguita",
        "l'indirizzo dell'istruzione successiva",
        "i flag, come il riporto uscente e lo zero"
      ],
      correctIndex: 3,
      explanation: "La ALU produce il risultato dell'operazione insieme ai flag di stato (es. Zero, Carry, Overflow, Negativo)."
    },
    {
      id: 9,
      section: "mcq",
      topic: "ISA RISC-V",
      type: "mcq",
      question: "A che cosa serve `jalr x0, 0(x1)` alla fine di una procedura in RISC-V?",
      options: [
        "a tornare al chiamante, all'indirizzo che jal aveva salvato in x1",
        "a chiamare la procedura il cui indirizzo è in x0",
        "a salvare in x1 l'indirizzo di ritorno",
        "a saltare all'indirizzo 0"
      ],
      correctIndex: 0,
      explanation: "`jalr x0, 0(x1)` salta all'indirizzo contenuto in x1 (ra) scartando il nuovo indirizzo di ritorno nel registro cablato a zero x0."
    },
    {
      id: 10,
      section: "mcq",
      topic: "Informazione e Shannon",
      type: "mcq",
      question: "Una sorgente emette uno di 8 simboli equiprobabili. Quanta informazione porta ogni simbolo?",
      options: [
        "1/8 di bit",
        "1 bit",
        "8 bit",
        "3 bit"
      ],
      correctIndex: 3,
      explanation: "Con probabilità p = 1/8, l'informazione portata da ciascun simbolo è I = −log₂(1/8) = log₂(8) = 3 bit."
    },
    {
      id: 11,
      section: "mcq",
      topic: "ISA RISC-V",
      type: "mcq",
      question: "Perché i compilatori cercano di tenere le variabili nei registri?",
      options: [
        "perché l'accesso a un registro è molto più veloce dell'accesso alla memoria, e le istruzioni aritmetiche lavorano solo sui registri",
        "perché la memoria non può contenere numeri interi",
        "perché i registri sono più numerosi delle celle di memoria",
        "perché nel RISC-V le load e le store sono più lente solo per le variabili globali"
      ],
      correctIndex: 0,
      explanation: "RISC-V è un'architettura load/store: le istruzioni ALU operano solo sui registri, che sono inoltre molto più veloci della memoria centrale."
    },
    {
      id: 12,
      section: "mcq",
      topic: "Reti Combinatorie",
      type: "mcq",
      question: "Si esegua la sintesi minima con Quine-McCluskey della funzione Z = Σ(m0, m2, m3, m6, m7, m8, m9, m15) + DON'T(m4, m11, m12). Qual è la forma minima in somma di prodotti?",
      options: [
        "A'D' + AB'C' + CD",
        "A'D' + AB'C'",
        "CD",
        "A'C'D + ACD' + BC'"
      ],
      correctIndex: 0,
      explanation: "A'D' copre {0, 2, 4*, 6}, AB'C' copre {8, 9}, e CD copre {3, 7, 11*, 15}: tutti i mintermini richiesti sono coperti senza includere zeri."
    },
    {
      id: 13,
      section: "mcq",
      topic: "Prestazioni e Amdahl",
      type: "mcq",
      question: "Due calcolatori A e B sono identici, salvo che in B la CPU è 10 volte più veloce. Su una certa applicazione, su A, la CPU assorbe il 30% del tempo di esecuzione. Quanto vale lo speedup di B rispetto ad A?",
      options: [
        "1,43",
        "2,70",
        "10,00",
        "1,37"
      ],
      correctIndex: 3,
      explanation: "Per la legge di Amdahl: SP = 1 / ((1 − 0,30) + 0,30 / 10) = 1 / 0,73 ≈ 1,37."
    },
    {
      id: 14,
      section: "mcq",
      topic: "Prestazioni",
      type: "mcq",
      question: "Nel calcolo delle prestazioni il T_cpu si divide in:",
      options: [
        "T_mem e T_cpu(user)",
        "T_elapsed e T_i/o",
        "T_elapsed, T_cpu(user) e T_cpu(so)",
        "T_cpu(user) + T_cpu(so)"
      ],
      correctIndex: 3,
      explanation: "Il tempo di CPU totale è la somma del tempo speso in codice utente T_cpu(user) e del tempo speso nel sistema operativo T_cpu(so) per conto del programma."
    },

    // =========================================================================
    // CROCETTE UFFICIALI — CAP 2 PRESTAZIONI (15–19)
    // =========================================================================
    {
      id: 15,
      section: "mcq",
      topic: "Prestazioni",
      type: "mcq",
      question: "A un server si aggiungono processori perché esegua più task distinti in parallelo, senza toccare la frequenza di clock. Che cosa succede?",
      options: [
        "migliora il throughput, mentre il tempo di esecuzione del singolo task resta quello di prima",
        "migliorano sia il throughput sia il tempo di esecuzione del singolo task",
        "migliora il tempo di esecuzione del singolo task, mentre il throughput resta quello di prima",
        "non migliora né l'uno né l'altro, perché la frequenza di clock non cambia"
      ],
      correctIndex: 0,
      explanation: "I task in coda vengono smaltiti più velocemente (throughput maggiore), ma un singolo task eseguito su un processore attraversa la macchina nello stesso tempo di prima."
    },
    {
      id: 16,
      section: "mcq",
      topic: "Prestazioni e Pipeline",
      type: "mcq",
      question: "Si passa da una CPU senza pipeline a una con pipeline, a parità di programma, di ISA e di tecnologia. Nella formula del tempo di CPU, che cosa cambia?",
      options: [
        "scende il CPI, che con la pipeline tende a 1; il numero di istruzioni non cambia",
        "scende il numero di istruzioni, perché la pipeline ne esegue più di una alla volta",
        "scende il tempo di ciclo, perché la pipeline accorcia il periodo di clock",
        "non cambia niente: la pipeline migliora il throughput, non il tempo di CPU"
      ],
      correctIndex: 0,
      explanation: "NI dipende da compilatore/ISA e T_ck dalla tecnologia; sovrapponendo le fasi di istruzioni diverse la pipeline porta a termine ~1 istruzione per ciclo, facendo scendere il CPI verso 1."
    },
    {
      id: 17,
      section: "mcq",
      topic: "Prestazioni",
      type: "mcq",
      question: "Due processori hanno la stessa ISA. Il primo dichiara 1200 MIPS, il secondo 1000 MIPS. Su uno stesso programma scritto in C:",
      options: [
        "non si può concludere niente: il MIPS non dipende dal numero di istruzioni del programma, e con due compilatori diversi quel numero cambia",
        "il primo lo esegue certamente prima, perché esegue più istruzioni al secondo",
        "il secondo lo esegue certamente prima, perché a MIPS più basso corrispondono istruzioni più potenti",
        "i due lo eseguono nello stesso tempo, perché hanno la stessa ISA"
      ],
      correctIndex: 0,
      explanation: "MIPS = f / (CPI · 10^6) non tiene conto di NI: un compilatore migliore sul secondo processore può generare meno istruzioni e finire prima."
    },
    {
      id: 18,
      section: "mcq",
      topic: "Prestazioni e Amdahl",
      type: "mcq",
      question: "Un miglioramento architetturale agisce sul 30% del tempo di esecuzione. Anche rendendo infinitamente veloce quella parte, lo speedup complessivo non può superare:",
      options: [
        "1,43",
        "3,33",
        "1,30",
        "non c'è alcun limite: basta aumentare abbastanza lo speedup parziale"
      ],
      correctIndex: 0,
      explanation: "Per la legge di Amdahl al limite (S_enh → ∞): SP_max = 1 / (1 − F) = 1 / 0,70 ≈ 1,43."
    },
    {
      id: 19,
      section: "mcq",
      topic: "Prestazioni e Benchmark",
      type: "mcq",
      question: "Linpack, il benchmark con cui si stila la classifica TOP500, è:",
      options: [
        "un benchmark kernel: una sezione estratta da programmi reali, qui l'algebra lineare densa",
        "un benchmark sintetico, come Dhrystone e Whetstone",
        "un benchmark reale, cioè un'applicazione completa messa in esecuzione",
        "un benchmark energetico, che misura le prestazioni per watt"
      ],
      correctIndex: 0,
      explanation: "Linpack è un kernel estratto da calcoli reali di algebra lineare densa (mentre Dhrystone/Whetstone sono sintetici e SPEC CPU è una suite di applicazioni reali)."
    },

    // =========================================================================
    // CROCETTE UFFICIALI — CAP 6 PROCESSORE E PIPELINE (20–27)
    // =========================================================================
    {
      id: 20,
      section: "mcq",
      topic: "Datapath RISC-V",
      type: "mcq",
      question: "Nel datapath monociclo del RISC-V, a che cosa serve il segnale di controllo MemtoReg?",
      options: [
        "sceglie che cosa va scritto nel registro destinazione: il dato letto dalla memoria (MemtoReg = 1) o il risultato della ALU (MemtoReg = 0)",
        "abilita la scrittura in memoria del contenuto di rs2",
        "sceglie se il secondo operando della ALU è rs2 o l'immediato esteso in segno",
        "sceglie se il PC passa a PC + 4 o all'indirizzo di destinazione del salto"
      ],
      correctIndex: 0,
      explanation: "MemtoReg comanda il mux verso il register file (1 per load, 0 per istruzioni R-type). B è MemWrite, C è ALUSrc, D è PCSrc."
    },
    {
      id: 21,
      section: "mcq",
      topic: "Datapath RISC-V",
      type: "mcq",
      question: "Le istruzioni add e sub hanno lo stesso opcode e lo stesso funct3 (000). Come fa il controllo della ALU a far eseguire la sottrazione per la sub?",
      options: [
        "riceve ALUOp = 10 («tipo R») e guarda funct7: 0100000 per la sub, 0000000 per la add",
        "l'unità di controllo principale distingue la sub dall'opcode e manda ALUOp = 01",
        "guarda solo funct3, che per la sub è diverso",
        "non lo fa: la sottrazione si ottiene sommando rs1 a rs2, e l'unità di controllo cambia di segno il risultato"
      ],
      correctIndex: 0,
      explanation: "Per il tipo R l'unità principale invia ALUOp = 10 e il controllo della ALU usa funct3 e funct7 (0100000 per sub) per generare il codice di sottrazione."
    },
    {
      id: 22,
      section: "mcq",
      topic: "Pipeline",
      type: "mcq",
      question: "Una pipeline ha cinque stadi che durano 150, 200, 180, 200 e 120 ps, e ogni registro di pipeline aggiunge 20 ps. Qual è il tempo di stadio?",
      options: [
        "220 ps",
        "190 ps",
        "200 ps",
        "870 ps"
      ],
      correctIndex: 0,
      explanation: "Il tempo di stadio è dettato dallo stadio più lento più il ritardo del registro di pipeline: max(150, 200, 180, 200, 120) + 20 = 220 ps."
    },
    {
      id: 23,
      section: "mcq",
      topic: "Pipeline",
      type: "mcq",
      question: "Che cosa contiene il registro di pipeline MEM/WB mentre una `ld` attraversa la pipeline?",
      options: [
        "il dato letto dalla memoria, il numero del registro destinazione e i segnali di controllo che servono allo stadio WB",
        "l'indirizzo calcolato dalla ALU, che la memoria deve ancora leggere",
        "l'istruzione appena letta dalla memoria istruzioni",
        "i contenuti di rs1 e rs2 letti dal register file"
      ],
      correctIndex: 0,
      explanation: "MEM/WB passa allo stadio WB esattamente ciò che gli serve: il dato letto dalla memoria, l'indice rd e i segnali di controllo WB."
    },
    {
      id: 24,
      section: "mcq",
      topic: "Pipeline",
      type: "mcq",
      question: "In una pipeline a cinque stadi, una `add` non usa la memoria dati. Che cosa fa nello stadio MEM?",
      options: [
        "lo attraversa senza fare niente: in una pipeline tutte le istruzioni passano per gli stessi stadi",
        "lo salta, e termina un ciclo prima delle load",
        "aspetta in EX che la memoria dati si liberi",
        "scrive il suo risultato nel register file, anticipando lo stadio WB"
      ],
      correctIndex: 0,
      explanation: "Tutte le istruzioni attraversano tutti e 5 gli stadi per mantenere la sincronizzazione ed evitare conflitti in scrittura sul register file."
    },
    {
      id: 25,
      section: "mcq",
      topic: "Pipeline e Alee",
      type: "mcq",
      question: "Si consideri la sequenza:\nld x1, 0(x2)\nadd x3, x1, x4\nsub x1, x5, x6\nQuali dipendenze ci sono sul registro x1?",
      options: [
        "una RAW fra ld e add, una WAW fra ld e sub, una WAR fra add e sub",
        "solo una RAW fra ld e add",
        "una RAW fra add e sub, e una WAW fra ld e add",
        "nessuna: sub scrive x1 dopo che add lo ha già letto"
      ],
      correctIndex: 0,
      explanation: "ld scrive x1 e add lo legge (RAW); ld e sub scrivono entrambi x1 (WAW); add legge x1 prima che sub lo sovrascriva (WAR)."
    },
    {
      id: 26,
      section: "mcq",
      topic: "Predizione dei Salti",
      type: "mcq",
      question: "Il salto all'indietro di un ciclo che si ripete 10 volte viene eseguito molte volte di seguito. A regime, quanti errori fa a ogni esecuzione del ciclo un predittore a 2 bit?",
      options: [
        "1",
        "2",
        "0",
        "9"
      ],
      correctIndex: 0,
      explanation: "Un predittore a 2 bit cambia predizione solo dopo due errori consecutivi: sbaglia all'uscita dal ciclo (passa allo stato debolmente 'preso'), poi al rientro del ciclo successivo indovina subito."
    },
    {
      id: 27,
      section: "mcq",
      topic: "Predizione dei Salti",
      type: "mcq",
      question: "Perché il Branch Target Buffer (BTB) si legge già nello stadio di fetch, insieme all'istruzione?",
      options: [
        "perché contiene anche l'indirizzo di destinazione: se la predizione è «preso», il fetch successivo parte subito da lì, senza aspettare la decodifica",
        "perché è più piccolo del branch prediction buffer, e quindi più veloce",
        "perché contiene la predizione statica decisa dal compilatore",
        "perché solo nel fetch si conosce l'esito del confronto della beq"
      ],
      correctIndex: 0,
      explanation: "A differenza del semplice BPB, il BTB memorizza anche il target address, azzerando la penalità di fetch sui salti predetti correttamente come presi."
    },

    // =========================================================================
    // CROCETTE UFFICIALI — CAP 7 MEMORIE E CACHE (28–32)
    // =========================================================================
    {
      id: 28,
      section: "mcq",
      topic: "Memorie",
      type: "mcq",
      question: "Perché una DRAM ha bisogno del refresh, e una SRAM no?",
      options: [
        "perché nella DRAM il bit è una carica in un condensatore, che si disperde: periodicamente bisogna leggere ogni bit e riscriverlo",
        "perché la DRAM è volatile e la SRAM no: senza refresh la DRAM perde i dati quando si spegne il calcolatore",
        "perché nella DRAM il bit è memorizzato in un flip-flop, che perde lo stato se non viene riletto",
        "perché nella DRAM l'indirizzo arriva in due tempi, prima la riga (RAS) e poi la colonna (CAS), e il refresh li riallinea"
      ],
      correctIndex: 0,
      explanation: "La DRAM memorizza ogni bit come carica in un condensatore soggetto a dispersione; la SRAM usa flip-flop stabili finché alimentati (entrambe sono comunque volatili)."
    },
    {
      id: 29,
      section: "mcq",
      topic: "Cache e Località",
      type: "mcq",
      question: "Un ciclo calcola `sum = sum + a[i]` per i da 0 a n − 1, con `a` vettore di interi in memoria. Che località sfruttano gli accessi ad `a[i]` e a `sum`?",
      options: [
        "a[i] la località spaziale, perché gli elementi sono consecutivi e cadono nello stesso blocco; sum la località temporale, perché si riusa a ogni iterazione",
        "a[i] la località temporale e sum quella spaziale",
        "entrambi solo la località temporale, perché il ciclo si ripete",
        "a[i] nessuna, perché ogni elemento si legge una volta sola; sum la località temporale"
      ],
      correctIndex: 0,
      explanation: "a[i] scorre indirizzi contigui (località spaziale); sum è sempre la stessa variabile riutilizzata a ogni ciclo (località temporale)."
    },
    {
      id: 30,
      section: "mcq",
      topic: "Organizzazione Cache",
      type: "mcq",
      question: "Una cache a 2 vie si sostituisce con una cache a 8 vie della stessa capacità e con blocchi della stessa dimensione. Che cosa succede?",
      options: [
        "i set diventano un quarto: l'index perde 2 bit, il tag ne guadagna 2, e per ogni accesso si confrontano 8 tag invece di 2",
        "i set diventano quattro volte di più: l'index guadagna 2 bit e il tag ne perde 2",
        "l'offset perde 2 bit, perché ogni via contiene un quarto dei byte",
        "i campi dell'indirizzo restano gli stessi: cambia solo il numero di comparatori"
      ],
      correctIndex: 0,
      explanation: "Quadruplicando le vie a capacità e blocco fissi, il numero di set si divide per 4 (−2 bit di index, +2 bit di tag) e servono 8 comparatori di tag per set."
    },
    {
      id: 31,
      section: "mcq",
      topic: "Miss di Cache",
      type: "mcq",
      question: "Si raddoppia la capacità di una cache, lasciando uguali associatività e dimensione del blocco. Quale tipo di miss resta uguale?",
      options: [
        "i miss obbligatori (compulsory)",
        "i miss di capacità",
        "i miss di conflitto",
        "nessuno: diminuiscono tutti e tre"
      ],
      correctIndex: 0,
      explanation: "I miss obbligatori (cold miss) avvengono al primissimo accesso a ciascun blocco e non dipendono dalla capacità della cache."
    },
    {
      id: 32,
      section: "mcq",
      topic: "Politiche di Scrittura Cache",
      type: "mcq",
      question: "In una cache write-back si deve rimpiazzare una linea il cui dirty bit vale 0. Che cosa si fa?",
      options: [
        "la si scarta senza scriverla nel livello inferiore, perché la sua copia là è identica",
        "la si copia nel livello inferiore, come tutte le linee rimpiazzate",
        "la si mette nel write buffer, che la scriverà in memoria quando il bus è libero",
        "la si scrive nel livello inferiore solo se la cache è write allocate"
      ],
      correctIndex: 0,
      explanation: "Se dirty = 0 la linea non è mai stata modificata in cache, quindi la copia nel livello inferiore è già aggiornata e non serve alcuna scrittura."
    },

    // =========================================================================
    // CROCETTE AGGIUNTIVE DAL PROGRAMMA (33–38)
    // =========================================================================
    {
      id: 33,
      section: "mcq",
      topic: "Codifica e Hamming",
      type: "mcq",
      question: "Qual è la distanza di Hamming minima necessaria tra parole di codice per poter CORREGGERE 1 singolo errore di bit?",
      options: [
        "3",
        "2",
        "1",
        "4"
      ],
      correctIndex: 0,
      explanation: "Per rilevare d errori serve distanza d + 1; per correggere t errori serve distanza 2t + 1 (quindi per t = 1 serve distanza minima 3)."
    },
    {
      id: 34,
      section: "mcq",
      topic: "Architetture Parallele",
      type: "mcq",
      question: "Nella tassonomia di Flynn, a quale classe appartiene un processore multicore general-purpose moderno?",
      options: [
        "MIMD (Multiple Instruction, Multiple Data)",
        "SISD (Single Instruction, Single Data)",
        "SIMD (Single Instruction, Multiple Data)",
        "MISD (Multiple Instruction, Single Data)"
      ],
      correctIndex: 0,
      explanation: "In un multicore ogni core esegue il proprio flusso di istruzioni sui propri dati (MIMD)."
    },
    {
      id: 35,
      section: "mcq",
      topic: "GPU e Calcolo Eterogeneo",
      type: "mcq",
      question: "Che cosa caratterizza il modello di esecuzione SIMT delle GPU moderne?",
      options: [
        "Gruppi di thread (warp/wavefront) eseguono in lockstep la stessa istruzione su dati diversi, massimizzando il throughput parallelo",
        "Ogni singolo core è ottimizzato per la minima latenza di un solo thread sequenziale con grandi cache L1/L2",
        "Le GPU non dispongono di registri propri ma accedono solo alla RAM di sistema",
        "Un solo flusso di dati viene elaborato da più istruzioni diverse contemporaneamente"
      ],
      correctIndex: 0,
      explanation: "Le GPU privilegiano il throughput massivo tramite il modello SIMT (Single Instruction, Multiple Threads), a differenza delle CPU ottimizzate per bassa latenza."
    },
    {
      id: 36,
      section: "mcq",
      topic: "I/O e RAID",
      type: "mcq",
      question: "Quale livello RAID offre striping con parità distribuita su tutti i dischi, tollerando il guasto di 1 singolo disco senza un disco di parità dedicato che faccia da collo di bottiglia?",
      options: [
        "RAID 5",
        "RAID 0",
        "RAID 1",
        "RAID 4"
      ],
      correctIndex: 0,
      explanation: "RAID 0 non ha ridondanza; RAID 1 è mirroring; RAID 4 usa un disco di parità dedicato (collo di bottiglia in scrittura); RAID 5 distribuisce la parità su tutti i dischi."
    },
    {
      id: 37,
      section: "mcq",
      topic: "RISC vs CISC",
      type: "mcq",
      question: "Quale delle seguenti caratteristiche è tipica di un'architettura RISC (come RISC-V)?",
      options: [
        "Istruzioni di lunghezza fissa, architettura load/store e ampio register file uniforme",
        "Istruzioni di lunghezza variabile che operano direttamente da memoria a memoria",
        "Pochissimi registri general-purpose e moltissimi modi di indirizzamento complessi",
        "Assenza di pipeline per semplificare il datapath"
      ],
      correctIndex: 0,
      explanation: "RISC punta su semplicità e regolarità (lunghezza fissa, load/store, molti registri) per facilitare pipelining ed efficienza hardware."
    },
    {
      id: 38,
      section: "mcq",
      topic: "I/O e Interrupt",
      type: "mcq",
      question: "Qual è il vantaggio principale della gestione dell'I/O tramite interrupt rispetto al polling (busy waiting)?",
      options: [
        "La CPU non spreca cicli interrogando continuamente la periferica, ma viene avvisata solo quando il dispositivo è pronto",
        "Gli interrupt eliminano del tutto la necessità di bus e controller di I/O",
        "Il polling non può funzionare su architetture a 64 bit",
        "Gli interrupt non richiedono salvataggio del contesto della CPU"
      ],
      correctIndex: 0,
      explanation: "Con gli interrupt la CPU può eseguire altro lavoro utile finché la periferica non segnala un evento attivando la relativa ISR (Interrupt Service Routine)."
    },

    // =========================================================================
    // ESERCIZI GUIDATI UFFICIALI (39–48) — da Cap2, Cap6, Cap7
    // =========================================================================
    {
      id: 39,
      section: "open",
      topic: "Prestazioni (Esercizio)",
      type: "recall",
      question: "P1 lavora a 2,5 GHz su 800 M istruzioni: ALU 45% (CPI 1), load-store 25% (CPI 5), salti 20% (CPI 2), controllo 10% (CPI 3). Calcola CPI medio, T_CPU e MIPS di P1. Confrontalo con P2 (stessa ISA, 3 GHz, CPI 2,6) sia a parità di istruzioni sia con +20% istruzioni.",
      expectedAnswer: "• CPI medio P1 = 0,45·1 + 0,25·5 + 0,20·2 + 0,10·3 = 0,45 + 1,25 + 0,40 + 0,30 = 2,4.\n• T_CPU(P1) = (800·10^6 · 2,4) / (2,5·10^9) = 0,768 s.\n• MIPS(P1) = 2500 / 2,4 ≈ 1042 MIPS.\n\n• P2 stesse istruzioni: T_CPU = (800·10^6 · 2,6) / (3·10^9) = 0,693 s; MIPS(P2) = 3000 / 2,6 ≈ 1154 MIPS (vince P2).\n• P2 con +20% istruzioni (960 M): T_CPU = (960·10^6 · 2,6) / (3·10^9) = 0,832 s → P1 è più veloce (0,768 s vs 0,832 s) pur dichiarando meno MIPS!",
      explanation: "Il MIPS non tiene conto del numero di istruzioni NI."
    },
    {
      id: 40,
      section: "open",
      topic: "Prestazioni (Esercizio)",
      type: "recall",
      question: "Un'applicazione impiega 24 s. Un nuovo compilatore usa il 65% delle istruzioni ma fa salire il CPI del 15% sullo stesso processore. Quanto impiega, qual è lo speedup e fino a quale aumento del CPI resta conveniente?",
      expectedAnswer: "• Nuovo tempo: T_nuovo = 24 · 0,65 · 1,15 = 24 · 0,7475 = 17,94 s.\n• Speedup: SP = 24 / 17,94 = 1 / 0,7475 ≈ 1,34 (guadagno ~34%).\n• Soglia di convenienza: occorre 0,65 · (1 + ΔCPI) < 1 ⇒ 1 + ΔCPI < 1 / 0,65 ≈ 1,538 ⇒ il CPI può salire al massimo del 53,8%.",
      explanation: "A parità di clock, conta il prodotto dei rapporti (NI_new/NI_old) · (CPI_new/CPI_old)."
    },
    {
      id: 41,
      section: "open",
      topic: "Amdahl (Esercizio)",
      type: "recall",
      question: "Su un calcolatore il tempo si ripartisce in: 55% CPU, 30% memoria, 15% I/O.\nProposta 1: CPU 4× più veloce (+60% costo).\nProposta 2: memoria 2× e I/O 3× (+20% costo).\nQuale dà speedup maggiore? Quale conviene per euro? Qual è lo speedup adottandole entrambe?",
      expectedAnswer: "• Proposta 1: SP₁ = 1 / (0,45 + 0,55/4) = 1 / 0,5875 ≈ 1,70. Rapporto SP/costo = 1,70 / 1,60 = 1,064.\n• Proposta 2: SP₂ = 1 / (0,55 + 0,30/2 + 0,15/3) = 1 / (0,55 + 0,15 + 0,05) = 1 / 0,75 ≈ 1,33. Rapporto SP/costo = 1,33 / 1,20 = 1,111.\n• In assoluto vince la Proposta 1 (1,70 vs 1,33); a parità di spesa vince la Proposta 2 (1,111 vs 1,064).\n• Entrambe insieme: SP_tot = 1 / (0,55/4 + 0,30/2 + 0,15/3) = 1 / 0,3375 ≈ 2,96.",
      explanation: "Quando si migliorano più frazioni insieme, i contributi si sommano al denominatore della legge di Amdahl."
    },
    {
      id: 42,
      section: "open",
      topic: "Pipeline (Esercizio)",
      type: "recall",
      question: "Una pipeline ha k = 6 stadi con tempo di stadio 250 ps (registri compresi). La versione monociclo impiega 1200 ps per istruzione. Calcola: (a) tempo per 40 istruzioni senza stalli, (b) speedup rispetto a 6 stadi non pipelined, (c) speedup rispetto al monociclo, (d) limiti per n → ∞.",
      expectedAnswer: "• (a) T_pipe(40) = (k + n − 1) · τ = (6 + 40 − 1) · 250 ps = 45 · 250 = 11 250 ps (11,25 ns).\n• (b) Senza pipeline (6·250 = 1500 ps/istr): T = 40 · 1500 = 60 000 ps ⇒ SP = 60 000 / 11 250 = 5,33.\n• (c) Monociclo: T = 40 · 1200 = 48 000 ps ⇒ SP = 48 000 / 11 250 = 4,27.\n• (d) Per n → ∞: rispetto a non-pipelined tende a k = 6; rispetto al monociclo tende a 1200 / 250 = 4,8.",
      explanation: "Lo speedup rispetto al monociclo è inferiore a k a causa dello sbilanciamento degli stadi e dell'overhead dei registri di pipeline."
    },
    {
      id: 43,
      section: "open",
      topic: "Pipeline e Alee (Esercizio)",
      type: "recall",
      question: "Una pipeline a 5 stadi ha CPI = 1 senza alee e una sola memoria condivisa tra istruzioni e dati. Il 35% delle istruzioni accede alla memoria dati, causando 1 ciclo di stallo per alea strutturale. Calcola CPI e speedup rispetto al caso ideale (k = 5). Cosa cambia con due memorie separate?",
      expectedAnswer: "• CPI = 1 + 0,35 · 1 = 1,35.\n• Speedup reale = k / CPI = 5 / 1,35 ≈ 3,70 (invece di 5).\n• Con due memorie separate (architettura Harvard per cache L1 I-cache / D-cache), IF e MEM non competono più sulla stessa risorsa: l'alea strutturale sparisce e lo speedup torna a k = 5.",
      explanation: "Le alee strutturali si eliminano duplicando le risorse contese."
    },
    {
      id: 44,
      section: "open",
      topic: "Predizione Salti e BTB (Esercizio)",
      type: "recall",
      question: "Una CPU pipelined ha CPI_ideale = 1. I salti sono il 20% delle istruzioni (60% presi). Il BTB ha hit rate 90% e accuratezza 80%; su miss BTB si prosegue come 'non preso'. Ogni errore costa 2 cicli di stallo. Calcola penalità media per salto e CPI medio (anche con accuratezza 90%).",
      expectedAnswer: "• Penalità per salto = (hit_BTB · err_pred + miss_BTB · P(preso)) · costo = (0,90 · 0,20 + 0,10 · 0,60) · 2 = (0,18 + 0,06) · 2 = 0,48 cicli/salto.\n• CPI = 1 + 0,20 · 0,48 = 1,096.\n• Con accuratezza 90% (err = 0,10): penalità = (0,90 · 0,10 + 0,10 · 0,60) · 2 = 0,30 cicli/salto ⇒ CPI = 1 + 0,20 · 0,30 = 1,06.",
      explanation: "Un salto genera stalli in due casi: hit nel BTB con predizione errata, oppure miss nel BTB quando il salto era effettivamente preso."
    },
    {
      id: 45,
      section: "open",
      topic: "Banchi di Memoria (Esercizio)",
      type: "recall",
      question: "Un processore ha bus dati da 32 bit e bus indirizzi da 26 bit (indirizzi di byte). Si usano chip da 4 MB × 8 bit. Quanti chip in parallelo per banco? Quanti banchi in serie per coprire l'intero spazio? Come si dividono i 26 bit di indirizzo?",
      expectedAnswer: "• Chip in parallelo per banco: 32 / 8 = 4 chip. Capacità di un banco = 4 · 4 MB = 16 MB.\n• Spazio indirizzabile: 2^26 B = 64 MB. Banchi in serie: 64 MB / 16 MB = 4 banchi (totale 4 · 4 = 16 chip).\n• Divisione dei 26 bit:\n  - A1–A0 (2 bit): selezione del byte nella parola (quale chip nel banco).\n  - A23–A2 (22 bit): cella interna al chip (4 M = 2^22 celle).\n  - A25–A24 (2 bit): selezione del banco tramite decoder 2→4 sui chip select.",
      explanation: "In parallelo si aumenta la larghezza di parola; in serie si aumenta il numero di indirizzi."
    },
    {
      id: 46,
      section: "open",
      topic: "Cache Directory e Indirizzi (Esercizio)",
      type: "recall",
      question: "Una cache da 256 KB, set-associative a 4 vie, ha blocchi da 32 byte e indirizzi a 32 bit. Calcola: (a) bit di offset, index e tag, (b) dimensione della cache directory (tag arrotondati a byte interi, senza bit di stato), (c) quanti blocchi con lo stesso index possono coesistere in cache.",
      expectedAnswer: "• (a) Offset = log₂(32) = 5 bit. Linee totali = 256 KB / 32 B = 8 K = 2^13. Set = 8 K / 4 = 2 K = 2^11 ⇒ Index = 11 bit. Tag = 32 − 11 − 5 = 16 bit.\n• (b) La directory ha 1 tag per linea (8 K tag, NON per set). Ogni tag = 16 bit = 2 byte ⇒ 8 K · 2 B = 16 KB.\n• (c) In una cache a 4 vie, fino a 4 blocchi diversi con lo stesso index possono coesistere contemporaneamente nello stesso set.",
      explanation: "Ricorda: i tag nella directory sono tanti quante le linee totali, e le vie determinano quanti blocchi condividono lo stesso set."
    },
    {
      id: 47,
      section: "open",
      topic: "Tempo Medio di Accesso e L2 (Esercizio)",
      type: "recall",
      question: "CPU a 3 GHz, CPI_ideale = 1, L1 split: I-cache miss rate 2%, D-cache miss rate 5%, load/store = 30% delle istruzioni. Hit = 1 ciclo, RAM = 60 ns. Calcola: (a) cicli per accesso RAM, (b) AMAT dati, (c) CPI reale, (d) CPI con L2 (5 ns, hit rate 80% sugli accessi che le arrivano).",
      expectedAnswer: "• (a) T_ck = 1/3 ns ⇒ RAM = 60 ns · 3 GHz = 180 cicli.\n• (b) AMAT dati = 1 + 0,05 · 180 = 10 cicli (≈ 3,33 ns).\n• (c) Stalli/istr = 0,02 · 180 + 0,30 · 0,05 · 180 = 3,6 + 2,7 = 6,3 ⇒ CPI = 1 + 6,3 = 7,3.\n• (d) L2 = 5 ns = 15 cicli. Costo medio miss L1 = 15 + 0,20 · 180 = 51 cicli.\n  AMAT dati = 1 + 0,05 · 51 = 3,55 cicli.\n  CPI = 1 + (0,02 + 0,30 · 0,05) · 51 = 1 + 0,035 · 51 = 2,785 (speedup = 7,3 / 2,785 ≈ 2,62).",
      explanation: "I miss della I-cache pesano sul 100% delle istruzioni; quelli della D-cache solo sulla frazione di load/store."
    },
    {
      id: 48,
      section: "open",
      topic: "Pipeline e Trasferimenti (Esercizio)",
      type: "recall",
      question: "Nella pipeline a 5 stadi del RISC-V, descrivi cosa accade in ciascuno stadio (IF, ID, EX, MEM, WB) per una `add` e quali differenze ci sono negli stadi EX e MEM per una `ld`.",
      expectedAnswer: "Per una `add`:\n• IF: IF/ID ← M[PC]; PC ← PC + 4 (fetch istruzione).\n• ID: ID/EX ← R[rs1], R[rs2] (decodifica e lettura registri).\n• EX: EX/MEM ← R[rs1] + R[rs2] (somma in ALU).\n• MEM: MEM/WB ← EX/MEM (attraversato a vuoto).\n• WB: R[rd] ← MEM/WB (scrittura risultato).\n\nPer una `ld` cambiano EX e MEM:\n• EX: EX/MEM ← R[rs1] + imm (calcolo indirizzo effettivo).\n• MEM: MEM/WB ← M[EX/MEM] (lettura dato dalla memoria).",
      explanation: "La struttura a 5 stadi rimane identica; cambiano solo i segnali di controllo che attivano ALU, memoria e write-back."
    },

    // =========================================================================
    // COLLEGAMENTI (49–51)
    // =========================================================================
    {
      id: 49,
      section: "interactive",
      topic: "Architetture Parallele",
      type: "matching",
      question: "Tassonomia di Flynn: abbina ciascuna classe alla sua descrizione.",
      choices: [
        "Singolo flusso di istruzioni su singolo flusso di dati (CPU sequenziale classica)",
        "Singolo flusso di istruzioni su flussi multipli di dati (unità vettoriali / AVX)",
        "Flussi multipli di istruzioni su singolo flusso di dati (sistemi ridondanti fault-tolerant)",
        "Flussi multipli di istruzioni su flussi multipli di dati (sistemi multicore e cluster)"
      ],
      pairs: [
        { prompt: "SISD", answerIndex: 0 },
        { prompt: "SIMD", answerIndex: 1 },
        { prompt: "MISD", answerIndex: 2 },
        { prompt: "MIMD", answerIndex: 3 }
      ],
      explanation: "La classificazione di Flynn incrocia il numero di flussi di istruzioni (Single/Multiple) e di dati (Single/Multiple)."
    },
    {
      id: 50,
      section: "interactive",
      topic: "Datapath RISC-V",
      type: "matching",
      question: "Segnali di controllo del datapath monociclo RISC-V: associa ogni segnale alla sua funzione.",
      choices: [
        "Sceglie se scrivere nel register file il dato letto dalla memoria o il risultato della ALU",
        "Abilita la scrittura del contenuto di rs2 nella memoria dati",
        "Sceglie se il secondo operando della ALU è rs2 o l'immediato esteso in segno",
        "Combinato con il flag Zero della ALU per decidere se saltare al target del branch"
      ],
      pairs: [
        { prompt: "MemtoReg", answerIndex: 0 },
        { prompt: "MemWrite", answerIndex: 1 },
        { prompt: "ALUSrc", answerIndex: 2 },
        { prompt: "Branch", answerIndex: 3 }
      ],
      explanation: "MemtoReg → mux WB; MemWrite → scrittura D-mem; ALUSrc → mux 2° operando ALU; Branch → abilitazione salto condizionato."
    },
    {
      id: 51,
      section: "interactive",
      topic: "I/O e RAID",
      type: "matching",
      question: "Livelli RAID: associa ciascun livello alla sua caratteristica principale.",
      choices: [
        "Striping puro per massime prestazioni, nessuna ridondanza",
        "Mirroring completo dei dati su due dischi",
        "Striping con parità distribuita su tutti i dischi (tollera 1 guasto)",
        "Striping con doppia parità distribuita (tollera 2 guasti simultanei)"
      ],
      pairs: [
        { prompt: "RAID 0", answerIndex: 0 },
        { prompt: "RAID 1", answerIndex: 1 },
        { prompt: "RAID 5", answerIndex: 2 },
        { prompt: "RAID 6", answerIndex: 3 }
      ],
      explanation: "RAID 0 = striping; RAID 1 = mirroring; RAID 5 = parità singola distribuita; RAID 6 = doppia parità distribuita."
    }
  ]
};
