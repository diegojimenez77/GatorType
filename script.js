const wordLists = {
    english: [
    "the", "be", "of", "and", "a", "to", "in", "he", "have", "it",
    "that", "for", "they", "I", "with", "as", "not", "on", "she", "at",
    "by", "this", "we", "you", "do", "but", "from", "or", "which", "one",
    "would", "all", "will", "there", "say", "who", "make", "when", "can", "more",
    "if", "no", "man", "out", "other", "so", "what", "time", "up", "go",
    "about", "than", "into", "could", "state", "only", "new", "year", "some", "take",
    "come", "these", "know", "see", "use", "get", "like", "then", "first", "any",
    "work", "now", "may", "such", "give", "over", "think", "most", "even", "find",
    "day", "also", "after", "way", "many", "must", "look", "before", "great", "back",
    "through", "long", "where", "much", "should", "well", "people", "down", "own", "just",
    "because", "good", "each", "those", "feel", "seem", "how", "high", "too", "place",
    "little", "world", "very", "still", "nation", "hand", "old", "life", "tell", "write",
    "become", "here", "show", "house", "both", "between", "need", "mean", "call", "develop",
    "under", "last", "right", "move", "thing", "general", "school", "never", "same", "another",
    "begin", "while", "number", "part", "turn", "real", "leave", "might", "want", "point",
    "form", "off", "child", "few", "small", "since", "against", "ask", "late", "home",
    "interest", "large", "person", "end", "open", "public", "follow", "during", "present", "without"
    ],
    spanish: [
        "el", "la", "de", "que", "y", "a", "en", "un", "ser", "se",
        "no", "haber", "por", "con", "su", "para", "como", "estar", "tener", "le",
        "lo", "todo", "pero", "más", "hacer", "o", "poder", "decir", "este", "ir",
        "otro", "ese", "si", "me", "ya", "ver", "porque", "dar", "cuando", "él",
        "muy", "sin", "vez", "mucho", "saber", "qué", "sobre", "mi", "alguno", "mismo",
        "yo", "también", "hasta", "año", "dos", "querer", "entre", "así", "primero", "desde",
        "grande", "eso", "ni", "nos", "llegar", "pasar", "tiempo", "ella", "día", "uno",
        "bien", "poco", "deber", "entonces", "poner", "cosa", "tanto", "hombre", "parecer", "nuestro",
        "tan", "donde", "ahora", "parte", "después", "vida", "quedar", "siempre", "creer", "hablar",
        "llevar", "dejar", "nada", "cada", "seguir", "menos", "nuevo", "encontrar", "algo", "solo",
        "mundo", "casa", "agua", "trabajo", "mujer", "gracias", "país", "ciudad", "amor", "gente"
    ],
    italian: [
        "il", "di", "che", "e", "la", "a", "un", "in", "è", "per",
        "non", "una", "mi", "sono", "ho", "ma", "lo", "ha", "le", "si",
        "ti", "con", "ci", "se", "da", "come", "io", "questo", "qui", "hai",
        "della", "lei", "più", "mio", "fare", "anche", "no", "cosa", "bene", "qualcosa",
        "dire", "me", "tutto", "va", "fatto", "te", "ora", "perché", "sì", "casa",
        "voglio", "essere", "lui", "prima", "due", "molto", "devo", "stato", "vita", "quando",
        "tempo", "uomo", "donna", "anno", "giorno", "mano", "modo", "parte", "ancora", "dopo",
        "senza", "grande", "nuovo", "primo", "stesso", "dove", "ogni", "sempre", "vero", "sapere",
        "vedere", "dare", "volere", "parlare", "trovare", "pensare", "mondo", "paese", "acqua", "lavoro",
        "gente", "città", "amore", "grazie", "bello", "piccolo", "niente", "sotto", "sopra", "cuore"
    ],
    french: [
        "le", "de", "un", "être", "et", "à", "il", "avoir", "ne", "je",
        "son", "que", "se", "qui", "ce", "dans", "en", "du", "elle", "au",
        "pour", "pas", "vous", "par", "sur", "faire", "plus", "dire", "me", "on",
        "mon", "lui", "nous", "comme", "mais", "pouvoir", "avec", "tout", "y", "aller",
        "voir", "bien", "où", "sans", "tu", "ou", "leur", "homme", "si", "deux",
        "moi", "vouloir", "te", "femme", "venir", "quand", "grand", "celui", "notre", "devoir",
        "là", "jour", "prendre", "même", "votre", "rien", "petit", "encore", "aussi", "peu",
        "quelque", "temps", "très", "savoir", "falloir", "monde", "donner", "an", "vie", "eau",
        "travail", "pays", "ville", "amour", "merci", "bonjour", "beau", "nouveau", "premier", "toujours",
        "après", "avant", "chose", "parler", "trouver", "penser", "aimer", "vivre", "coeur", "main"
    ]
};

// Coherent passages for the medium/hard difficulties, per language.
// medium: meaningful prose with punctuation (no numbers).
// hard: meaningful prose with numbers, punctuation and tougher words.
const passages = {
    english: {
        medium: [
            "The old house stood at the end of the lane, silent and patient. Margaret pushed open the heavy door, and the scent of dust and forgotten years rushed out to greet her. Every shadow felt familiar, and every creak of the floor was a whispered memory of a childhood she had tried so hard to forget.",
            "Light behaves as both a wave and a particle, a strange duality that puzzled scientists for generations. When a beam strikes the surface of calm water, part of it bends inward while the rest reflects away, scattering slowly into the gentle colors we know as a rainbow.",
            "Beneath the quiet sea, strange creatures drift through the dark, glowing softly like distant stars. They have never seen the sun, and yet they thrive, feeding on the gentle rain of life that falls slowly from the bright world far above them.",
            "Snow fell silently over the little mountain village, covering the rooftops in soft white blankets. Smoke curled from the chimneys, and the windows glowed with warm golden light. In the square, children laughed and chased each other, their breath rising like tiny clouds into the freezing air.",
            "Every morning the old painter walked down to the shore with his easel and brushes. He believed the sea was never the same twice, that its colors changed with every passing hour. People said he was strange, but he only smiled, for he had learned to see beauty where others saw merely water and stone.",
            "When autumn arrives, the birds gather in great restless flocks, sensing the coming cold. They rise together into the pale sky and turn toward the south, guided by something ancient and unseen. Across mountains and oceans they travel, never doubting the long and difficult road ahead.",
            "The library was quiet after midnight, lit only by a single lamp upon the desk. Rows of silent books waited patiently in the dark, holding within them countless lives and distant worlds. To open one was to step gently through a doorway into another time, another mind, another dream.",
            "Plants capture the energy of sunlight and transform it into the sugars that feed their growth. Through tiny pores in their leaves they breathe, releasing the oxygen that fills our air. In this quiet and tireless process lies the foundation of nearly every living thing upon the earth.",
            "She wrote the letter slowly, choosing each word as if it were the last she would ever send. She told him of the garden, of the rain, of the long evenings when she missed him most. Then she folded the page, held it against her heart, and placed it in a drawer she would never open again.",
            "The river begins as a thin trickle high among the cold and silent peaks. Slowly it gathers strength, joining streams and falling over stones, until it becomes a broad and steady current. At last it reaches the sea, carrying with it the memory of every mountain it has left behind.",
            "The lighthouse stood alone upon the cliff, watching over the dark sea night after night. Its light turned without rest, warning the ships of the danger of the hidden rocks. The old keeper, faithful to his duty, climbed the narrow stairs each evening to light the flame."
        ],
        hard: [
            "In 1969, humanity achieved the unthinkable: 3 astronauts traveled nearly 384,000 kilometers to reach the Moon. The voyage lasted about 76 hours, and the spacecraft reached speeds above 39,000 km/h - an extraordinary triumph of engineering, courage, and relentless curiosity.",
            "The laboratory processed 1,250 samples across 18 months, detecting concentrations as small as 0.003 milligrams. Their findings, published in Volume 42 (March 2021), questioned decades of assumptions about photosynthesis, respiration, and the fragile equilibrium of living ecosystems.",
            "The Great Pyramid of Giza, built around 2560 B.C., originally rose to a height of 146.6 meters. It contained roughly 2,300,000 stone blocks, each weighing between 2 and 15 tons. For nearly 3,800 years it remained the tallest structure ever made by human hands.",
            "Light travels at exactly 299,792 kilometers per second, a limit that nothing in the universe can exceed. Sunlight, for example, requires about 8 minutes and 20 seconds to cross the 150,000,000 kilometers between the Sun and our small, fragile planet.",
            "On Monday the index fell by 3.7%, erasing nearly $1.2 billion in value within 6 hours. Analysts warned that inflation, now above 8%, could force the central bank to raise interest rates by 0.5% before the end of the year.",
            "The marathon covers exactly 42.195 kilometers, a distance that tests both body and will. In 2018, the record was lowered to 2 hours, 1 minute, and 39 seconds - an average pace of roughly 21 km/h, sustained without pause across the entire grueling course.",
            "The human heart beats about 100,000 times each day, pumping nearly 7,500 liters of blood through 100,000 kilometers of vessels. Meanwhile, the body replaces millions of cells every second, a silent renewal that continues, unnoticed, for some 80 years.",
            "Global temperatures have risen by roughly 1.1 degrees since 1880, and sea levels climb nearly 3.3 millimeters each year. Scientists warn that exceeding 1.5 degrees could displace 200,000,000 people and threaten the survival of countless fragile species.",
            "A modern processor performs billions of operations per second, switching transistors barely 5 nanometers wide. In 1956, a single megabyte of storage weighed over 900 kilograms; today, a device smaller than a coin holds 1,000,000 times as much.",
            "At its height, around 117 A.D., the Roman Empire stretched across 5,000,000 square kilometers and ruled nearly 60,000,000 people. Its roads, totaling more than 400,000 kilometers, bound together 3 continents under a single, restless, and ambitious power."
        ]
    },
    spanish: {
        medium: [
            "La vieja casa se alzaba al final del camino, silenciosa y paciente. Margarita empujó la pesada puerta, y el aroma del polvo y de los años olvidados salió a recibirla. Cada sombra le resultaba familiar, y cada crujido del suelo era el susurro de una infancia que había intentado olvidar.",
            "La luz se comporta como una onda y como una partícula, una extraña dualidad que desconcertó a los científicos durante generaciones. Cuando un rayo golpea la superficie del agua tranquila, una parte se curva hacia dentro mientras el resto se refleja y se dispersa en los colores del arcoíris.",
            "Bajo el mar silencioso, criaturas extrañas se deslizan entre la oscuridad, brillando suavemente como estrellas lejanas. Nunca han visto el sol y, sin embargo, prosperan, alimentándose de la suave lluvia de vida que cae lentamente desde el mundo luminoso que se extiende muy por encima de ellas.",
            "La nieve caía en silencio sobre el pequeño pueblo de montaña, cubriendo los tejados con suaves mantas blancas. El humo se enroscaba en las chimeneas, y las ventanas brillaban con una cálida luz dorada. En la plaza, los niños reían y se perseguían, y su aliento se elevaba como diminutas nubes en el aire helado.",
            "Cada mañana, el viejo pintor bajaba a la orilla con su caballete y sus pinceles. Creía que el mar nunca era el mismo dos veces, que sus colores cambiaban con cada hora que pasaba. La gente decía que era extraño, pero él solo sonreía, pues había aprendido a ver belleza donde otros veían apenas agua y piedra.",
            "Cuando llega el otoño, los pájaros se reúnen en grandes bandadas inquietas, presintiendo el frío que se acerca. Se elevan juntos hacia el cielo pálido y giran hacia el sur, guiados por algo antiguo e invisible. A través de montañas y océanos viajan, sin dudar nunca del largo y difícil camino que les espera.",
            "La biblioteca quedaba en silencio después de medianoche, iluminada solo por una lámpara sobre el escritorio. Hileras de libros callados esperaban pacientemente en la oscuridad, guardando en su interior incontables vidas y mundos lejanos. Abrir uno era cruzar suavemente una puerta hacia otro tiempo, otra mente, otro sueño.",
            "Las plantas capturan la energía de la luz del sol y la transforman en los azúcares que alimentan su crecimiento. A través de diminutos poros en sus hojas respiran, liberando el oxígeno que llena nuestro aire. En este proceso silencioso e incansable reside el fundamento de casi todos los seres vivos de la tierra.",
            "Escribió la carta despacio, eligiendo cada palabra como si fuera la última que enviaría jamás. Le habló del jardín, de la lluvia, de las largas tardes en que más lo echaba de menos. Luego dobló la hoja, la sostuvo contra su corazón y la guardó en un cajón que nunca volvería a abrir.",
            "El río comienza como un fino hilo de agua entre los picos fríos y silenciosos. Lentamente cobra fuerza, uniéndose a otros arroyos y cayendo sobre las piedras, hasta convertirse en una corriente ancha y constante. Al fin llega al mar, llevando consigo el recuerdo de cada montaña que ha dejado atrás.",
            "El faro se alzaba solitario sobre el acantilado, vigilando el mar oscuro noche tras noche. Su luz giraba sin descanso, advirtiendo a los barcos del peligro de las rocas escondidas. El viejo guardián, fiel a su deber, subía cada tarde la estrecha escalera para encender la llama."
        ],
        hard: [
            "En 1969, la humanidad logró lo impensable: 3 astronautas viajaron casi 384.000 kilómetros para llegar a la Luna. ¿Te imaginas? El viaje duró unas 76 horas, y la nave alcanzó velocidades superiores a 39.000 km/h; un triunfo extraordinario de ingeniería, valor y curiosidad.",
            "El laboratorio analizó 1.250 muestras durante 18 meses, detectando concentraciones de apenas 0,003 miligramos. Sus hallazgos, publicados en el Volumen 42 (marzo de 2021), cuestionaron décadas de suposiciones sobre la fotosíntesis, la respiración y el frágil equilibrio de los ecosistemas.",
            "La Gran Pirámide de Guiza, construida hacia el 2560 a.C., se elevaba originalmente a una altura de 146,6 metros. Contenía unos 2.300.000 bloques de piedra, cada uno con un peso de entre 2 y 15 toneladas. Durante casi 3.800 años fue la estructura más alta jamás levantada por manos humanas.",
            "La luz viaja a exactamente 299.792 kilómetros por segundo, un límite que nada en el universo puede superar. La luz del sol, por ejemplo, necesita unos 8 minutos y 20 segundos para recorrer los 150.000.000 de kilómetros que separan el Sol de nuestro pequeño y frágil planeta.",
            "El lunes, el índice cayó un 3,7%, borrando casi 1.200 millones de dólares en valor en tan solo 6 horas. Los analistas advirtieron que la inflación, ahora por encima del 8%, podría obligar al banco central a subir los tipos de interés un 0,5% antes de fin de año.",
            "El maratón abarca exactamente 42,195 kilómetros, una distancia que pone a prueba tanto el cuerpo como la voluntad. En 2018, el récord se rebajó a 2 horas, 1 minuto y 39 segundos; un ritmo medio de unos 21 km/h, sostenido sin pausa a lo largo de todo el agotador recorrido.",
            "El corazón humano late unas 100.000 veces al día, bombeando casi 7.500 litros de sangre a través de 100.000 kilómetros de vasos. Mientras tanto, el cuerpo reemplaza millones de células cada segundo, una renovación silenciosa que continúa, inadvertida, durante unos 80 años.",
            "Las temperaturas globales han subido aproximadamente 1,1 grados desde 1880, y el nivel del mar asciende casi 3,3 milímetros cada año. Los científicos advierten que superar los 1,5 grados podría desplazar a 200.000.000 de personas y amenazar la supervivencia de innumerables especies frágiles.",
            "Un procesador moderno realiza miles de millones de operaciones por segundo, conmutando transistores de apenas 5 nanómetros de ancho. En 1956, un solo megabyte de almacenamiento pesaba más de 900 kilogramos; hoy, un dispositivo más pequeño que una moneda guarda 1.000.000 de veces más.",
            "En su apogeo, hacia el 117 d.C., el Imperio Romano se extendía por 5.000.000 de kilómetros cuadrados y gobernaba a casi 60.000.000 de personas. Sus calzadas, que sumaban más de 400.000 kilómetros, unían 3 continentes bajo un único poder, inquieto y ambicioso."
        ]
    },
    italian: {
        medium: [
            "La vecchia casa sorgeva in fondo al sentiero, silenziosa e paziente. Margherita spinse la pesante porta, e il profumo della polvere e degli anni dimenticati uscì ad accoglierla. Ogni ombra le sembrava familiare, e ogni scricchiolio del pavimento era il sussurro di un'infanzia che aveva tanto cercato di dimenticare.",
            "La luce si comporta come un'onda e come una particella, una strana dualità che ha confuso gli scienziati per generazioni. Quando un raggio colpisce la superficie dell'acqua calma, una parte si piega verso l'interno mentre il resto si riflette e si disperde nei colori dell'arcobaleno.",
            "Sotto il mare silenzioso, strane creature scivolano nell'oscurità, brillando dolcemente come stelle lontane. Non hanno mai visto il sole, eppure prosperano, nutrendosi della delicata pioggia di vita che cade lentamente dal mondo luminoso molto al di sopra di loro.",
            "La neve cadeva in silenzio sul piccolo villaggio di montagna, coprendo i tetti con morbide coperte bianche. Il fumo si arricciava dai camini, e le finestre brillavano di una calda luce dorata. Nella piazza, i bambini ridevano e si rincorrevano, e il loro respiro saliva come piccole nuvole nell'aria gelida.",
            "Ogni mattina il vecchio pittore scendeva fino alla riva con il suo cavalletto e i suoi pennelli. Credeva che il mare non fosse mai lo stesso due volte, che i suoi colori cambiassero con ogni ora che passava. La gente diceva che era strano, ma lui sorrideva soltanto, perché aveva imparato a vedere bellezza dove altri vedevano soltanto acqua e pietra.",
            "Quando arriva l'autunno, gli uccelli si radunano in grandi stormi inquieti, presagendo il freddo che si avvicina. Si alzano insieme verso il cielo pallido e si voltano verso sud, guidati da qualcosa di antico e invisibile. Attraverso montagne e oceani viaggiano, senza mai dubitare della lunga e difficile strada che li attende.",
            "La biblioteca restava in silenzio dopo mezzanotte, illuminata solo da una lampada sulla scrivania. File di libri silenziosi aspettavano pazientemente nel buio, custodendo al loro interno innumerevoli vite e mondi lontani. Aprirne uno significava varcare dolcemente una porta verso un altro tempo, un'altra mente, un altro sogno.",
            "Le piante catturano l'energia della luce del sole e la trasformano negli zuccheri che nutrono la loro crescita. Attraverso minuscoli pori nelle loro foglie respirano, rilasciando l'ossigeno che riempie la nostra aria. In questo processo silenzioso e instancabile risiede il fondamento di quasi ogni essere vivente sulla terra.",
            "Scrisse la lettera lentamente, scegliendo ogni parola come se fosse l'ultima che avrebbe mai inviato. Gli parlò del giardino, della pioggia, delle lunghe sere in cui più gli mancava. Poi piegò il foglio, lo strinse contro il cuore e lo ripose in un cassetto che non avrebbe mai più aperto.",
            "Il fiume comincia come un sottile filo d'acqua tra le vette fredde e silenziose. Lentamente prende forza, unendosi ad altri ruscelli e cadendo sulle pietre, finché diventa una corrente ampia e costante. Alla fine raggiunge il mare, portando con sé il ricordo di ogni montagna che ha lasciato alle spalle.",
            "Il faro si ergeva solitario sulla scogliera, vegliando sul mare scuro notte dopo notte. La sua luce ruotava senza sosta, avvertendo le navi del pericolo degli scogli nascosti. Il vecchio guardiano, fedele al suo dovere, saliva ogni sera la stretta scala per accendere la fiamma."
        ],
        hard: [
            "Nel 1969, l'umanità realizzò l'impensabile: 3 astronauti viaggiarono per quasi 384.000 chilometri fino alla Luna. Il viaggio durò circa 76 ore, e la navicella superò i 39.000 km/h; un trionfo straordinario di ingegneria, coraggio e curiosità.",
            "Il laboratorio analizzò 1.250 campioni in 18 mesi, rilevando concentrazioni di appena 0,003 milligrammi. I risultati, pubblicati nel Volume 42 (marzo 2021), misero in dubbio decenni di ipotesi sulla fotosintesi, la respirazione e il fragile equilibrio degli ecosistemi.",
            "La Grande Piramide di Giza, costruita intorno al 2560 a.C., si ergeva originariamente a un'altezza di 146,6 metri. Conteneva circa 2.300.000 blocchi di pietra, ciascuno del peso compreso tra 2 e 15 tonnellate. Per quasi 3.800 anni fu la struttura più alta mai costruita da mani umane.",
            "La luce viaggia esattamente a 299.792 chilometri al secondo, un limite che nulla nell'universo può superare. La luce del sole, per esempio, impiega circa 8 minuti e 20 secondi per attraversare i 150.000.000 di chilometri tra il Sole e il nostro piccolo e fragile pianeta.",
            "Lunedì l'indice è sceso del 3,7%, cancellando quasi 1.200 milioni di dollari di valore in appena 6 ore. Gli analisti hanno avvertito che l'inflazione, ora sopra l'8%, potrebbe costringere la banca centrale ad alzare i tassi di interesse dello 0,5% entro la fine dell'anno.",
            "La maratona copre esattamente 42,195 chilometri, una distanza che mette alla prova sia il corpo sia la volontà. Nel 2018 il record è stato abbassato a 2 ore, 1 minuto e 39 secondi; un ritmo medio di circa 21 km/h, sostenuto senza sosta lungo tutto il faticoso percorso.",
            "Il cuore umano batte circa 100.000 volte al giorno, pompando quasi 7.500 litri di sangue attraverso 100.000 chilometri di vasi. Nel frattempo, il corpo sostituisce milioni di cellule ogni secondo, un rinnovamento silenzioso che continua, inosservato, per circa 80 anni.",
            "Le temperature globali sono aumentate di circa 1,1 gradi dal 1880, e il livello del mare sale di quasi 3,3 millimetri ogni anno. Gli scienziati avvertono che superare 1,5 gradi potrebbe costringere 200.000.000 di persone a spostarsi e minacciare la sopravvivenza di innumerevoli specie fragili.",
            "Un processore moderno esegue miliardi di operazioni al secondo, commutando transistor larghi appena 5 nanometri. Nel 1956, un singolo megabyte di memoria pesava oltre 900 chilogrammi; oggi, un dispositivo più piccolo di una moneta ne contiene 1.000.000 di volte di più.",
            "Al suo apice, intorno al 117 d.C., l'Impero Romano si estendeva su 5.000.000 di chilometri quadrati e governava quasi 60.000.000 di persone. Le sue strade, che superavano i 400.000 chilometri, univano 3 continenti sotto un unico potere, inquieto e ambizioso."
        ]
    },
    french: {
        medium: [
            "La vieille maison se dressait au bout du chemin, silencieuse et patiente. Marguerite poussa la lourde porte, et l'odeur de la poussière et des années oubliées vint à sa rencontre. Chaque ombre lui semblait familière, et chaque craquement du plancher était le murmure d'une enfance qu'elle avait tant cherché à oublier.",
            "La lumière se comporte à la fois comme une onde et comme une particule, une étrange dualité qui a troublé les scientifiques pendant des générations. Lorsqu'un rayon frappe la surface de l'eau calme, une partie se courbe vers l'intérieur tandis que le reste se reflète et se disperse dans les couleurs de l'arc-en-ciel.",
            "Sous la mer silencieuse, d'étranges créatures glissent dans l'obscurité, brillant doucement comme des étoiles lointaines. Elles n'ont jamais vu le soleil, et pourtant elles prospèrent, se nourrissant de la douce pluie de vie qui tombe lentement du monde lumineux bien au-dessus d'elles.",
            "La neige tombait en silence sur le petit village de montagne, couvrant les toits de douces couvertures blanches. La fumée s'enroulait au-dessus des cheminées, et les fenêtres brillaient d'une chaude lumière dorée. Sur la place, les enfants riaient et se poursuivaient, et leur souffle montait comme de minuscules nuages dans l'air glacé.",
            "Chaque matin, le vieux peintre descendait jusqu'au rivage avec son chevalet et ses pinceaux. Il croyait que la mer n'était jamais la même deux fois, que ses couleurs changeaient à chaque heure qui passait. Les gens disaient qu'il était étrange, mais il se contentait de sourire, car il avait appris à voir la beauté là où d'autres ne voyaient que de l'eau et de la pierre.",
            "Quand l'automne arrive, les oiseaux se rassemblent en grandes nuées inquiètes, pressentant le froid qui approche. Ils s'élèvent ensemble vers le ciel pâle et se tournent vers le sud, guidés par quelque chose d'ancien et d'invisible. À travers les montagnes et les océans ils voyagent, sans jamais douter du long et difficile chemin qui les attend.",
            "La bibliothèque restait silencieuse après minuit, éclairée seulement par une lampe posée sur le bureau. Des rangées de livres muets attendaient patiemment dans l'obscurité, gardant en eux d'innombrables vies et des mondes lointains. En ouvrir un, c'était franchir doucement une porte vers un autre temps, un autre esprit, un autre rêve.",
            "Les plantes captent l'énergie de la lumière du soleil et la transforment en sucres qui nourrissent leur croissance. À travers de minuscules pores dans leurs feuilles, elles respirent, libérant l'oxygène qui remplit notre air. Dans ce processus silencieux et infatigable réside le fondement de presque tous les êtres vivants de la terre.",
            "Elle écrivit la lettre lentement, choisissant chaque mot comme si c'était le dernier qu'elle enverrait jamais. Elle lui parla du jardin, de la pluie, des longues soirées où il lui manquait le plus. Puis elle plia la feuille, la serra contre son cœur et la rangea dans un tiroir qu'elle n'ouvrirait plus jamais.",
            "La rivière commence comme un mince filet d'eau parmi les sommets froids et silencieux. Lentement elle prend de la force, rejoignant d'autres ruisseaux et tombant sur les pierres, jusqu'à devenir un courant large et régulier. Enfin elle atteint la mer, emportant avec elle le souvenir de chaque montagne qu'elle a laissée derrière elle.",
            "Le phare se dressait, solitaire, au sommet de la falaise, veillant sur la mer sombre nuit après nuit. Sa lumière tournait sans relâche, avertissant les navires du danger des rochers cachés. Le vieux gardien, fidèle à son devoir, montait chaque soir l'étroit escalier pour allumer la flamme."
        ],
        hard: [
            "En 1969, l'humanité réalisa l'impensable: 3 astronautes parcoururent près de 384000 kilomètres pour atteindre la Lune. Le voyage dura environ 76 heures, et le vaisseau dépassa les 39000 km/h; un triomphe extraordinaire d'ingénierie, de courage et de curiosité.",
            "Le laboratoire analysa 1250 échantillons en 18 mois, détectant des concentrations d'à peine 0,003 milligramme. Leurs résultats, publiés dans le Volume 42 (mars 2021), remirent en question des décennies d'hypothèses sur la photosynthèse et la respiration.",
            "La Grande Pyramide de Gizeh, construite vers 2560 av. J.-C., s'élevait à l'origine à une hauteur de 146,6 mètres. Elle contenait environ 2300000 blocs de pierre, pesant chacun entre 2 et 15 tonnes. Pendant près de 3800 ans, elle resta la structure la plus haute jamais bâtie par des mains humaines.",
            "La lumière voyage à exactement 299792 kilomètres par seconde, une limite que rien dans l'univers ne peut dépasser. La lumière du soleil, par exemple, met environ 8 minutes et 20 secondes pour parcourir les 150000000 de kilomètres qui séparent le Soleil de notre petite et fragile planète.",
            "Lundi, l'indice a chuté de 3,7%, effaçant près de 1,2 milliard de dollars de valeur en seulement 6 heures. Les analystes ont averti que l'inflation, désormais au-dessus de 8%, pourrait contraindre la banque centrale à relever les taux d'intérêt de 0,5% avant la fin de l'année.",
            "Le marathon couvre exactement 42,195 kilomètres, une distance qui met à l'épreuve le corps et la volonté. En 2018, le record a été abaissé à 2 heures, 1 minute et 39 secondes; une allure moyenne d'environ 21 km/h, maintenue sans pause sur tout le parcours épuisant.",
            "Le cœur humain bat environ 100000 fois par jour, pompant près de 7500 litres de sang à travers 100000 kilomètres de vaisseaux. Pendant ce temps, le corps remplace des millions de cellules chaque seconde, un renouvellement silencieux qui se poursuit, inaperçu, pendant quelque 80 ans.",
            "Les températures mondiales ont augmenté d'environ 1,1 degré depuis 1880, et le niveau de la mer monte de près de 3,3 millimètres chaque année. Les scientifiques avertissent que dépasser 1,5 degré pourrait déplacer 200000000 de personnes et menacer la survie d'innombrables espèces fragiles.",
            "Un processeur moderne effectue des milliards d'opérations par seconde, commutant des transistors d'à peine 5 nanomètres de large. En 1956, un seul mégaoctet de stockage pesait plus de 900 kilogrammes; aujourd'hui, un appareil plus petit qu'une pièce en contient 1000000 de fois plus.",
            "À son apogée, vers 117 apr. J.-C., l'Empire romain s'étendait sur 5000000 de kilomètres carrés et gouvernait près de 60000000 de personnes. Ses routes, totalisant plus de 400000 kilomètres, reliaient 3 continents sous un seul pouvoir, inquiet et ambitieux."
        ]
    }
};

// Super-hard "code" difficulty: real snippets packed with symbols and operators.
// Language-independent (used regardless of the selected spoken language).
// Code samples are kept with real newlines and indentation. The leading
// whitespace and line breaks are rendered visually (the typist still types
// each line's words separated by spaces), so the exercise looks like real code.
const codeSnippets = [
`function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
`const nums = [1, 2, 3, 4, 5];
const total = nums.reduce((acc, n) => acc + n, 0);
console.log(total);`,
`def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + [pivot] + quicksort(right)`,
`public static int max(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}`,
`.btn:hover {
    color: #e2b714;
    background: rgba(0, 0, 0, 0.5);
    transform: translateY(-2px);
}`,
`SELECT name, COUNT(*) AS total
FROM users
WHERE age >= 18
GROUP BY name
ORDER BY total DESC;`,
`for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        result.push(arr[i] * 2);
    }
}`,
`<div class="card" id="main">
    <h1>Hello</h1>
    <p>World &amp; everyone!</p>
</div>`
];

const fingerMap = {
    'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky', '1': 'left-pinky', '!': 'left-pinky', '`': 'left-pinky', '~': 'left-pinky',
    'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring', '2': 'left-ring', '@': 'left-ring',
    'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle', '3': 'left-middle', '#': 'left-middle',
    'r': 'left-index', 'f': 'left-index', 'v': 'left-index', '4': 'left-index', '$': 'left-index',
    't': 'left-index', 'g': 'left-index', 'b': 'left-index', '5': 'left-index', '%': 'left-index',
    
    'y': 'right-index', 'h': 'right-index', 'n': 'right-index', '6': 'right-index', '^': 'right-index',
    'u': 'right-index', 'j': 'right-index', 'm': 'right-index', '7': 'right-index', '&': 'right-index',
    'i': 'right-middle', 'k': 'right-middle', ',': 'right-middle', '8': 'right-middle', '*': 'right-middle', '<': 'right-middle',
    'o': 'right-ring', 'l': 'right-ring', '.': 'right-ring', '9': 'right-ring', '(': 'right-ring', '>': 'right-ring',
    'p': 'right-pinky', ';': 'right-pinky', '/': 'right-pinky', '0': 'right-pinky', ')': 'right-pinky',
    '-': 'right-pinky', '_': 'right-pinky', '=': 'right-pinky', '+': 'right-pinky', '[': 'right-pinky', '{': 'right-pinky',
    ']': 'right-pinky', '}': 'right-pinky', "'": 'right-pinky', '"': 'right-pinky', '\\': 'right-pinky', '|': 'right-pinky',
    ':': 'right-pinky', '?': 'right-pinky',
    
    ' ': 'thumb'
};

// Decorative top function row (not used for highlighting).
const KB_FUNCTION = ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'];

// Modifier key widths in keyboard "units" (1u = a standard letter key).
const KB_MOD_UNITS = { Backspace: 2, Tab: 1.5, Caps: 1.75, Enter: 2.25, ShiftL: 2.25, ShiftR: 2.75, Space: 6.25 };

// On-screen keyboard layout (US QWERTY). Each entry is [base, shiftedChar?] or
// a modifier marked with mod:'name'. Modifiers display a label and span wider.
const KB_LAYOUT = [
    [['`', '~'], ['1', '!'], ['2', '@'], ['3', '#'], ['4', '$'], ['5', '%'], ['6', '^'], ['7', '&'], ['8', '*'], ['9', '('], ['0', ')'], ['-', '_'], ['=', '+'], { mod: 'Backspace' }],
    [{ mod: 'Tab' }, ['q'], ['w'], ['e'], ['r'], ['t'], ['y'], ['u'], ['i'], ['o'], ['p'], ['[', '{'], [']', '}'], ['\\', '|']],
    [{ mod: 'Caps' }, ['a'], ['s'], ['d'], ['f'], ['g'], ['h'], ['j'], ['k'], ['l'], [';', ':'], ["'", '"'], { mod: 'Enter' }],
    [{ mod: 'ShiftL' }, ['z'], ['x'], ['c'], ['v'], ['b'], ['n'], ['m'], [',', '<'], ['.', '>'], ['/', '?'], { mod: 'ShiftR' }],
    [{ mod: 'Space' }],
];

// Lookups built by buildKeyboard().
const keyByChar = {};   // character -> { el, shift }
let shiftLeftEl = null, shiftRightEl = null;

// Elements
const wordsWrapper = document.getElementById('words-wrapper');
const hiddenInput = document.getElementById('hidden-input');
const caret = document.getElementById('caret');
const timerDisplay = document.getElementById('timer');
const liveStats = document.getElementById('live-stats');
const restartBtn = document.getElementById('restart-btn');
const nextLessonBtn = document.getElementById('next-lesson-btn');
const resultsContainer = document.getElementById('results-container');
const lessonBanner = document.getElementById('lesson-banner');
const lessonLevelEl = document.getElementById('lesson-level');
const lessonNameEl = document.getElementById('lesson-name');
const lessonExitBtn = document.getElementById('lesson-exit-btn');
const typingContainer = document.querySelector('.typing-container');
const testConfig = document.querySelector('.test-config');
const timeBtns = document.querySelectorAll('.time-options .config-btn');
const modeBtns = document.querySelectorAll('.mode-toggles .config-btn');
const wordBtns = document.querySelectorAll('.word-options .config-btn');
const timeOptions = document.getElementById('time-options');
const wordOptions = document.getElementById('word-options');

// State
let words = [];
let currentWordIndex = 0;
let currentLetterIndex = 0;
let isTyping = false;
let testMode = 'time'; // 'time' | 'words'
let testDuration = 30; // default 30s
let testWordCount = 25; // default 25 words
let wordsCompleted = 0; // absolute progress, unaffected by line scrolling
let timeRemaining = testDuration;
let timerInterval = null;

// Keycap sound
let currentSound = 'off';
let audioCtx = null;
let masterGain = null;
let noiseBuffer = null;

// Language
let currentLanguage = 'english';
function getActiveWordList() {
    return wordLists[currentLanguage] || wordLists.english;
}

// Difficulty
let currentDifficulty = 'easy';
let tokenQueue = []; // buffered coherent tokens for medium/hard, kept across line scrolls
let codeMeta = null; // per-token { newline, indent, blankBefore } for formatted code layout
let codeMode = false; // true while rendering formatted code (super difficulty, free practice)

// Learning lessons (launched from learn.html via ?lesson=<id>)
let activeLesson = null; // the current lesson object, or null in free practice
let pathMode = false; // true when ?path=1 — follow global learning path order
let lessonKeys = null;   // character set for key-drill lessons ('keys' kind)

// AI Coach skill assessment (launched from coach.html via ?assess=1).
// A fixed, balanced text exercising letters, numbers, punctuation and symbols
// so we can score all five coach dimensions from a single comparable test.
let assessmentMode = false;
const ASSESSMENT_TEXT =
    "The project began in 2019, and by March 2021 it had grown 47%. " +
    "\"Speed matters,\" she said; \"accuracy matters more!\" " +
    "Contact: dev_team@site.org (please reply soon). " +
    "const sum = (a, b) => a + b; if (x >= 10 && y != 0) { total += x * 2; } " +
    "Costs rose from $3.50 to $12.99 - nearly 18% in 6 months. " +
    "Practice digits 1, 7, 23, 89 and symbols # & % ^ to widen your range.";
const ASSESSMENT_TOKENS = ASSESSMENT_TEXT.split(/\s+/).filter(Boolean);
const ASSESS_MIN = 5; // fewer samples needed per category for the short assessment
const LESSON_DIFFICULTY = { words: 'easy', medium: 'medium', hard: 'hard', code: 'super' };

// Flatten all lessons into an ordered list. Each entry is tagged with its
// `track` ('course' = skill foundations, 'speed' = WPM tiers) so "next lesson"
// stays within the same track.
function allLessons() {
    const out = [];
    (window.LESSONS || []).forEach(g =>
        g.lessons.forEach(l => out.push(Object.assign({}, l, { level: g.level, track: g.track || 'course' }))));
    (window.WPM_TIERS || []).forEach(t =>
        t.lessons.forEach(l => out.push(Object.assign({}, l, { level: t.name + ' · speed', track: t.id || 'speed' }))));
    return out;
}

function findLesson(id) {
    return allLessons().find(l => l.id === id) || null;
}

// Pick `count` tokens from an arbitrary list, splitting multi-word entries
// (e.g. phrases like "of the") into individual words.
function makeFromList(list, count) {
    const out = [];
    let guard = 0;
    while (out.length < count && guard < 5000) {
        const entry = list[Math.floor(Math.random() * list.length)];
        String(entry).split(/\s+/).filter(Boolean).forEach(t => {
            if (out.length < count) out.push(t);
        });
        guard++;
    }
    return out;
}

// Translate a lesson into the engine's mode/difficulty before a test starts.
function applyLessonConfig(lesson) {
    testMode = 'words';
    testWordCount = lesson.count || 25;
    if (lesson.kind === 'keys') {
        lessonKeys = lesson.keys || 'asdf';
        currentDifficulty = 'easy';
    } else if (lesson.kind === 'fixed') {
        lessonKeys = null;
        currentDifficulty = 'easy';
    } else if (lesson.passage) {
        lessonKeys = null;
        const tokens = String(lesson.passage).split(/\s+/).filter(Boolean);
        testWordCount = lesson.count || tokens.length;
        currentDifficulty = LESSON_DIFFICULTY[lesson.kind] || 'medium';
    } else {
        lessonKeys = null;
        currentDifficulty = LESSON_DIFFICULTY[lesson.kind] || 'easy';
    }
}

// Random drill groups built from a lesson's key set, e.g. "fjf", "asdf", "lkj".
function makeKeyDrill(count) {
    const chars = (lessonKeys || 'asdf').split('');
    const out = [];
    for (let i = 0; i < count; i++) {
        const len = 3 + Math.floor(Math.random() * 3); // 3-5 characters per group
        let w = '';
        for (let j = 0; j < len; j++) {
            w += chars[Math.floor(Math.random() * chars.length)];
        }
        out.push(w);
    }
    return out;
}

// Configure a finite, fixed assessment run (same content every time so the
// baseline and later attempts are directly comparable).
function applyAssessmentConfig() {
    activeLesson = null;
    lessonKeys = null;
    testMode = 'words';
    testWordCount = ASSESSMENT_TOKENS.length;
    currentDifficulty = 'hard'; // irrelevant to generation, but keeps state coherent
}

// Score helpers shared with the coach (kept local to avoid a hard dependency).
function coachClamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
function coachAccScore(pct) { return coachClamp(Math.round((pct - 70) / 30 * 100), 0, 100); }
function coachSpeedScore(wpm) { return coachClamp(Math.round(wpm / 1.2), 0, 100); }

// Build a 0-100 per-dimension snapshot from the just-finished assessment.
function computeAssessmentSnapshot(wpm, accuracyPct) {
    const catScore = pair => (pair[0] >= ASSESS_MIN ? coachAccScore(Math.round((pair[1] / pair[0]) * 100)) : null);
    const catPct = pair => (pair[0] >= ASSESS_MIN ? Math.round((pair[1] / pair[0]) * 100) : null);
    return {
        t: Date.now(),
        speed: coachSpeedScore(wpm),
        accuracy: skillTally.total >= ASSESS_MIN ? coachAccScore(accuracyPct) : null,
        numbers: catScore(skillTally.numbers),
        punctuation: catScore(skillTally.punctuation),
        symbols: catScore(skillTally.symbols),
        wpm: wpm,
        accPct: accuracyPct,
        numPct: catPct(skillTally.numbers),
        punPct: catPct(skillTally.punctuation),
        symPct: catPct(skillTally.symbols),
    };
}

// Persist a snapshot. The first one becomes the immutable baseline; the rest
// form a history the coach overlays on the radar as additional layers.
function storeCoachSnapshot(snap) {
    try {
        let snaps = [];
        try { snaps = JSON.parse(localStorage.getItem('gatortype-coach-snapshots') || '[]'); } catch (e) {}
        if (!Array.isArray(snaps)) snaps = [];
        snaps.push(snap);
        if (snaps.length > 30) snaps = snaps.slice(-30);
        localStorage.setItem('gatortype-coach-snapshots', JSON.stringify(snaps));
        if (!localStorage.getItem('gatortype-coach-baseline')) {
            localStorage.setItem('gatortype-coach-baseline', JSON.stringify(snap));
        }
    } catch (e) { /* localStorage unavailable */ }
}

function getPassages() {
    if (currentDifficulty === 'super') return codeSnippets;
    const byLang = passages[currentLanguage] || passages.english;
    return byLang[currentDifficulty] || byLang.medium || passages.english.medium;
}

function refillTokenQueue(min) {
    const pool = getPassages();
    let guard = 0;
    while (tokenQueue.length < min && guard < 1000) {
        const passage = pool[Math.floor(Math.random() * pool.length)];
        passage.split(/\s+/).filter(Boolean).forEach(t => tokenQueue.push(t));
        guard++;
    }
}

function takeTokens(n) {
    refillTokenQueue(n);
    return tokenQueue.splice(0, n);
}

// Produces `count` words according to the active difficulty:
// easy = random words; medium/hard = coherent passage tokens.
function makeWords(count) {
    if (assessmentMode) {
        return ASSESSMENT_TOKENS.slice(0, count);
    }
    if (activeLesson && activeLesson.kind === 'fixed' && Array.isArray(activeLesson.list)) {
        const out = [];
        for (let i = 0; i < count; i++) {
            out.push(activeLesson.list[i % activeLesson.list.length]);
        }
        return out;
    }
    if (activeLesson && activeLesson.passage) {
        const tokens = String(activeLesson.passage).split(/\s+/).filter(Boolean);
        if (tokens.length >= count) return tokens.slice(0, count);
        const out = [];
        for (let i = 0; i < count; i++) out.push(tokens[i % tokens.length]);
        return out;
    }
    if (lessonKeys) {
        return makeKeyDrill(count);
    }
    if (activeLesson && Array.isArray(activeLesson.list)) {
        return makeFromList(activeLesson.list, count);
    }
    if (currentDifficulty === 'easy') {
        const list = getActiveWordList();
        const out = [];
        for (let i = 0; i < count; i++) {
            out.push(list[Math.floor(Math.random() * list.length)]);
        }
        return out;
    }
    return takeTokens(count);
}

// Formatted code uses a finite, fixed exercise rather than the endless stream.
function isFiniteMode() {
    return testMode === 'words' || codeMode;
}

// Build a code exercise from `numSnippets` snippets, preserving indentation and
// line breaks. Returns { tokens, meta } where meta[i] flags the first token of a
// line (newline), its indent (leading spaces), and whether a blank line precedes it.
function makeCodeLayout(numSnippets) {
    const pool = codeSnippets.slice();
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const tokens = [];
    const meta = [];
    for (let s = 0; s < numSnippets; s++) {
        const snippet = pool[s % pool.length];
        const lines = snippet.replace(/\t/g, '    ').split('\n');
        let firstLineOfSnippet = true;
        lines.forEach(line => {
            const noTrail = line.replace(/\s+$/, '');
            const content = noTrail.trim();
            if (content === '') return; // blank lines handled via blankBefore
            const indent = (noTrail.match(/^ */) || [''])[0].length;
            const lineTokens = content.split(/\s+/).filter(Boolean);
            lineTokens.forEach((tok, ti) => {
                tokens.push(tok);
                meta.push({
                    newline: ti === 0,
                    indent: ti === 0 ? indent : 0,
                    blankBefore: ti === 0 && firstLineOfSnippet && s > 0,
                });
            });
            firstLineOfSnippet = false;
        });
    }
    return { tokens, meta };
}

// Stats
let stats = {
    correctChars: 0,
    incorrectChars: 0,
    extraChars: 0,
    missedChars: 0,
    totalKeystrokes: 0,
    startTime: 0,
};

// Per-test skill tally for the AI Coach. Each category holds [attempts, correct]
// measured against the EXPECTED character at each position, so it reflects the
// user's ability with that character type regardless of what they actually hit.
let skillTally = newSkillTally();

function newSkillTally() {
    return {
        total: 0, correct: 0,
        numbers: [0, 0],
        punctuation: [0, 0],
        symbols: [0, 0],
        letters: [0, 0],
    };
}

// Classify an expected character into a coach dimension.
function categorizeChar(ch) {
    if (/[0-9]/.test(ch)) return 'numbers';
    if (/[.,;:!?'"`\-\u00bf\u00a1\u2013\u2014\u2026\u00ab\u00bb\u201c\u201d\u2018\u2019]/.test(ch)) return 'punctuation';
    if (/[@#$%^&*()_+=\[\]{}|\\/<>~]/.test(ch)) return 'symbols';
    return 'letters';
}

// Record one keystroke against the expected character.
function tallyKeystroke(expected, correct, typed) {
    skillTally.total++;
    if (correct) skillTally.correct++;
    const cat = categorizeChar(expected);
    skillTally[cat][0]++;
    if (correct) skillTally[cat][1]++;
    if (window.GatorAnalytics) {
        window.GatorAnalytics.recordKeystroke(expected, typed || expected, correct, {
            source: window.GatorAnalytics.inferTypingSource({
                assessmentMode: assessmentMode,
                pathMode: pathMode,
                activeLesson: activeLesson
            })
        });
    }
}

function initTest() {
    // Lessons / assessment override mode/difficulty and hide the config row.
    if (assessmentMode) {
        applyAssessmentConfig();
        showLessonBanner({ level: 'AI Coach', title: 'Skill Assessment' });
        testConfig.style.display = 'none';
    } else if (activeLesson) {
        applyLessonConfig(activeLesson);
        showLessonBanner(activeLesson);
        testConfig.style.display = 'none';
    } else {
        hideLessonBanner();
        testConfig.style.display = '';
    }

    // Formatted-code layout for free-practice "code" difficulty.
    codeMode = currentDifficulty === 'super' && !assessmentMode && !activeLesson;

    currentWordIndex = 0;
    currentLetterIndex = 0;
    wordsCompleted = 0;
    tokenQueue = [];
    isTyping = false;
    timeRemaining = testDuration;
    liveStats.classList.add('hidden');
    typingContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    testConfig.style.opacity = '1';
    testConfig.style.pointerEvents = 'auto';
    
    stats = {
        correctChars: 0,
        incorrectChars: 0,
        extraChars: 0,
        missedChars: 0,
        totalKeystrokes: 0,
        startTime: 0,
    };
    skillTally = newSkillTally();

    if(timerInterval) clearInterval(timerInterval);

    // Time mode streams an effectively endless buffer; words mode uses a finite set.
    generateWords(testMode === 'time' ? 100 : testWordCount);
    // A code exercise is a fixed length; complete it when the last token is typed.
    if (codeMode) testWordCount = words.length;
    renderWords();
    updateLiveDisplay();
    focusInput();
    updateCaretPosition();
    updateVisualAid();
}

function updateLiveDisplay() {
    if (testMode === 'time') {
        timerDisplay.innerText = timeRemaining;
    } else {
        timerDisplay.innerText = `${wordsCompleted}/${testWordCount}`;
    }
}

function generateWords(count) {
    if (codeMode) {
        const layout = makeCodeLayout(testMode === 'time' ? 6 : 3);
        words = layout.tokens;
        codeMeta = layout.meta;
    } else {
        codeMeta = null;
        words = makeWords(count);
    }
}

function renderWords() {
    wordsWrapper.innerHTML = '';
    wordsWrapper.classList.toggle('code-mode', codeMode);

    words.forEach((word, i) => {
        // Code layout: force a line break (and optional blank line) before the
        // first token of each line, and indent it like the source.
        if (codeMode && codeMeta && codeMeta[i] && codeMeta[i].newline && i > 0) {
            const br = document.createElement('div');
            br.className = 'code-break' + (codeMeta[i].blankBefore ? ' blank' : '');
            wordsWrapper.appendChild(br);
        }

        const wordEl = document.createElement('div');
        wordEl.classList.add('word');
        if (codeMode && codeMeta && codeMeta[i] && codeMeta[i].indent) {
            wordEl.style.marginLeft = codeMeta[i].indent + 'ch';
        }

        word.split('').forEach(letter => {
            const letterEl = document.createElement('span');
            letterEl.classList.add('letter');
            letterEl.innerText = letter;
            wordEl.appendChild(letterEl);
        });
        
        wordsWrapper.appendChild(wordEl);
    });
    // Add caret back
    wordsWrapper.appendChild(caret);
}

function focusInput() {
    hiddenInput.focus();
    wordsWrapper.classList.remove('unfocused');
}

function handleInput(e) {
    playKeySound();

    if(!isTyping) {
        isTyping = true;
        stats.startTime = Date.now();
        liveStats.classList.remove('hidden');
        testConfig.style.opacity = '0';
        testConfig.style.pointerEvents = 'none';
        if (testMode === 'time') startTimer();
    }

    const typedChar = e.data;
    const inputType = e.inputType;

    if (inputType === 'deleteContentBackward') {
        handleBackspace();
        return;
    }

    // Ignore non-character inputs
    if(!typedChar) return;

    if (typedChar === ' ') {
        handleSpace();
        hiddenInput.value = ''; // clear space
        return;
    }

    const wordEls = document.querySelectorAll('.word');
    const currentWordEl = wordEls[currentWordIndex];
    if(!currentWordEl) return;
    const letterEls = currentWordEl.querySelectorAll('.letter');

    stats.totalKeystrokes++;

    // Prevent typing if we reached max extra letters
    if (currentLetterIndex >= letterEls.length + 10) return;

    if (currentLetterIndex < letterEls.length) {
        // Typing a letter within the word
        const letterEl = letterEls[currentLetterIndex];
        const isCorrect = typedChar === letterEl.innerText;
        tallyKeystroke(letterEl.innerText, isCorrect, typedChar);
        if (isCorrect) {
            letterEl.classList.add('correct');
            stats.correctChars++;
        } else {
            letterEl.classList.add('incorrect');
            stats.incorrectChars++;
        }
    } else {
        // Extra letters typed
        const extraLetterEl = document.createElement('span');
        extraLetterEl.classList.add('letter', 'extra');
        extraLetterEl.innerText = typedChar;
        currentWordEl.appendChild(extraLetterEl);
        stats.extraChars++;
    }

    currentLetterIndex++;
    caret.classList.add('typing');
    clearTimeout(caret.typingTimeout);
    caret.typingTimeout = setTimeout(() => caret.classList.remove('typing'), 500);

    updateCaretPosition();
    updateVisualAid();
    hiddenInput.value = ''; // keep input clean
    checkLineScroll();

    // In finite (words/code) mode, finish as soon as the final letter of the last word is reached.
    if (isFiniteMode() && wordsCompleted === testWordCount - 1 && currentLetterIndex >= letterEls.length) {
        endTest();
    }
}

function handleSpace() {
    const wordEls = document.querySelectorAll('.word');
    const currentWordEl = wordEls[currentWordIndex];
    const letterEls = currentWordEl.querySelectorAll('.letter');

    // Check if missed chars
    if (currentLetterIndex < letterEls.length) {
        const missMeta = window.GatorAnalytics ? {
            source: window.GatorAnalytics.inferTypingSource({
                assessmentMode: assessmentMode,
                pathMode: pathMode,
                activeLesson: activeLesson
            })
        } : null;
        for (let i = currentLetterIndex; i < letterEls.length; i++) {
            stats.missedChars++;
            if (window.GatorAnalytics) {
                window.GatorAnalytics.recordMissed(letterEls[i].innerText, missMeta);
            }
        }
        currentWordEl.classList.add('error-underline');
    } else {
        // Check if any errors in the word
        const hasErrors = currentWordEl.querySelectorAll('.incorrect, .extra').length > 0;
        if(hasErrors) currentWordEl.classList.add('error-underline');
    }

    currentWordIndex++;
    currentLetterIndex = 0;
    wordsCompleted++;

    if (isFiniteMode()) {
        if (testMode === 'words') updateLiveDisplay();
        if (wordsCompleted >= testWordCount) {
            endTest();
            return;
        }
    }

    updateCaretPosition();
    updateVisualAid();
    checkLineScroll();
}

function handleBackspace() {
    const wordEls = document.querySelectorAll('.word');
    let currentWordEl = wordEls[currentWordIndex];

    if (currentLetterIndex === 0) {
        if (currentWordIndex === 0) return; // Cannot go back further
        
        currentWordIndex--;
        if (wordsCompleted > 0) wordsCompleted--;
        currentWordEl = wordEls[currentWordIndex];
        
        // Count letters in the previous word
        const typedLetters = currentWordEl.querySelectorAll('.correct, .incorrect, .extra');
        currentLetterIndex = typedLetters.length;
        
        // Remove underline when going back
        currentWordEl.classList.remove('error-underline');
        if (testMode === 'words') updateLiveDisplay();
    } else {
        currentLetterIndex--;
        const letterEls = currentWordEl.querySelectorAll('.letter');
        const letterEl = letterEls[currentLetterIndex];
        
        if (letterEl.classList.contains('extra')) {
            letterEl.remove();
            stats.extraChars--;
        } else {
            if (letterEl.classList.contains('correct')) stats.correctChars--;
            if (letterEl.classList.contains('incorrect')) stats.incorrectChars--;
            letterEl.classList.remove('correct', 'incorrect');
        }
    }
    
    updateCaretPosition();
    updateVisualAid();
}

function updateCaretPosition() {
    const wordEls = document.querySelectorAll('.word');
    if(currentWordIndex >= wordEls.length) return;
    
    const currentWordEl = wordEls[currentWordIndex];
    const letterEls = currentWordEl.querySelectorAll('.letter');
    
    let targetEl;
    let offsetLeft = 0;
    let offsetTop = 0;

    if (currentLetterIndex < letterEls.length) {
        targetEl = letterEls[currentLetterIndex];
        offsetLeft = targetEl.offsetLeft;
        offsetTop = targetEl.offsetTop;
    } else {
        // At the end of the word
        if (letterEls.length > 0) {
            targetEl = letterEls[letterEls.length - 1];
            offsetLeft = targetEl.offsetLeft + targetEl.offsetWidth;
            offsetTop = targetEl.offsetTop;
        } else {
            offsetLeft = currentWordEl.offsetLeft;
            offsetTop = currentWordEl.offsetTop;
        }
    }

    // In the scrollable code view, keep the caret's line within the viewport.
    if (codeMode) {
        const lh = (currentWordEl && currentWordEl.offsetHeight) || 40;
        if (offsetTop < wordsWrapper.scrollTop) {
            wordsWrapper.scrollTop = offsetTop;
        } else if (offsetTop + lh > wordsWrapper.scrollTop + wordsWrapper.clientHeight) {
            wordsWrapper.scrollTop = offsetTop + lh - wordsWrapper.clientHeight;
        }
    }

    caret.style.transform = `translate(${offsetLeft}px, ${offsetTop}px)`;
}

// Build the on-screen keyboard from KB_LAYOUT and wire up the char->key lookup.
function buildKeyboard() {
    const board = document.getElementById('key-board');
    if (!board) return;
    board.innerHTML = '';

    // Width (in units) for an entry: modifiers and the wide backslash key vary.
    const unitsFor = (entry) => {
        if (entry.mod) return KB_MOD_UNITS[entry.mod] || 1;
        if (entry[0] === '\\') return 1.5;
        return 1;
    };
    const setWidth = (el, units) => {
        // Span the gaps a multi-unit key covers so rows stay aligned.
        el.style.width = `calc(var(--ku) * ${units} + ${units - 1} * var(--kg))`;
    };

    // Decorative function row.
    const fnRow = document.createElement('div');
    fnRow.className = 'kb-row kb-fn-row';
    KB_FUNCTION.forEach(label => {
        const key = document.createElement('div');
        key.className = 'key key-fn';
        key.textContent = label;
        fnRow.appendChild(key);
    });
    board.appendChild(fnRow);

    KB_LAYOUT.forEach(rowDef => {
        const row = document.createElement('div');
        row.className = 'kb-row';

        rowDef.forEach(entry => {
            const key = document.createElement('div');
            key.className = 'key';
            setWidth(key, unitsFor(entry));

            if (entry.mod) {
                const labels = { ShiftL: 'shift', ShiftR: 'shift', Space: 'space', Backspace: '\u232b', Tab: 'tab', Caps: 'caps', Enter: '\u23ce' };
                key.classList.add('key-mod', 'mod-' + entry.mod.toLowerCase());
                key.textContent = labels[entry.mod] || entry.mod.toLowerCase();
                if (entry.mod === 'Space') { key.dataset.finger = 'thumb'; keyByChar[' '] = { el: key, shift: false }; }
                if (entry.mod === 'ShiftL') shiftLeftEl = key;
                if (entry.mod === 'ShiftR') shiftRightEl = key;
            } else {
                const base = entry[0];
                const shifted = entry[1];
                const isLetter = /^[a-z]$/.test(base);
                key.textContent = isLetter ? base.toUpperCase() : base;
                const finger = fingerMap[base];
                if (finger && finger !== 'thumb') key.dataset.finger = finger;

                keyByChar[base] = { el: key, shift: false };
                if (isLetter) {
                    keyByChar[base.toUpperCase()] = { el: key, shift: true };
                } else if (shifted) {
                    keyByChar[shifted] = { el: key, shift: true };
                }
            }
            row.appendChild(key);
        });
        board.appendChild(row);
    });
}

// Highlight the physical key for the next expected character (and the matching
// Shift key when the character requires it).
function highlightNextKey(rawChar) {
    document.querySelectorAll('.key.next, .key.next-mod').forEach(el => el.classList.remove('next', 'next-mod'));
    if (!rawChar) return;

    const info = keyByChar[rawChar] || keyByChar[rawChar.toLowerCase()];
    if (!info) return;
    info.el.classList.add('next');

    if (info.shift) {
        // Use the Shift key on the opposite hand from the target key.
        const finger = info.el.dataset.finger || '';
        const shiftEl = finger.startsWith('left') ? shiftRightEl : shiftLeftEl;
        if (shiftEl) shiftEl.classList.add('next-mod');
    }
}

function updateVisualAid() {
    // Clear all active fingers
    document.querySelectorAll('.finger.active').forEach(el => el.classList.remove('active'));
    
    const wordEls = document.querySelectorAll('.word');
    if (currentWordIndex >= wordEls.length) { highlightNextKey(''); return; }
    
    const currentWordEl = wordEls[currentWordIndex];
    const letterEls = currentWordEl.querySelectorAll('.letter');
    
    let expectedChar = '';
    let rawChar = ' ';
    if (currentLetterIndex < letterEls.length) {
        rawChar = letterEls[currentLetterIndex].innerText;
        expectedChar = rawChar.toLowerCase();
    } else {
        expectedChar = ' '; // Expecting space
        rawChar = ' ';
    }
    
    const fingerId = fingerMap[expectedChar];
    if (fingerId) {
        if (fingerId === 'thumb') {
            document.getElementById('left-thumb').classList.add('active');
            document.getElementById('right-thumb').classList.add('active');
        } else {
            const fingerEl = document.getElementById(fingerId);
            if (fingerEl) fingerEl.classList.add('active');
        }
    }

    highlightNextKey(rawChar);
}

function checkLineScroll() {
    const wordEls = document.querySelectorAll('.word');
    if(currentWordIndex >= wordEls.length) return;
    
    const currentWordEl = wordEls[currentWordIndex];

    // Code mode keeps its full structure (no line removal); it scrolls instead.
    if (codeMode) return;

    // Line height is around 36px. 
    if (currentWordEl.offsetTop > 65) {
        // Remove the first line of words to scroll down
        const lineTop = wordEls[0].offsetTop;
        let wordsToRemove = 0;
        for (let i = 0; i < wordEls.length; i++) {
            if (wordEls[i].offsetTop === lineTop) {
                wordsToRemove++;
            } else {
                break;
            }
        }
        
        // Remove elements
        for(let i=0; i<wordsToRemove; i++) {
            wordEls[i].remove();
        }
        
        currentWordIndex -= wordsToRemove;
        updateCaretPosition();
        updateVisualAid();
        
        // Only the endless time mode streams in replacement words; words mode is finite.
        if (testMode === 'time') {
            const newWords = makeWords(wordsToRemove);
            newWords.forEach((word) => {
                const wordEl = document.createElement('div');
                wordEl.classList.add('word');
                word.split('').forEach(letter => {
                    const letterEl = document.createElement('span');
                    letterEl.classList.add('letter');
                    letterEl.innerText = letter;
                    wordEl.appendChild(letterEl);
                });
                wordsWrapper.insertBefore(wordEl, caret);
            });
        }
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = timeRemaining;
        if(timeRemaining <= 0) {
            endTest();
        }
    }, 1000);
}

function endTest() {
    clearInterval(timerInterval);
    isTyping = false;
    hiddenInput.blur();
    
    typingContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    calculateResults();
    updateNextLessonLabel();
    nextLessonBtn.focus();
}

// Lesson banner + "next lesson" helpers.
function showLessonBanner(lesson) {
    if (!lessonBanner) return;
    if (lessonLevelEl) lessonLevelEl.innerText = lesson.level || 'lesson';
    if (lessonNameEl) {
        lessonNameEl.innerText = lesson.final ? (lesson.title || 'Final test') : (lesson.title || '');
    }
    lessonBanner.classList.toggle('lesson-final', !!lesson.final);
    lessonBanner.classList.remove('hidden');
}

function hideLessonBanner() {
    if (lessonBanner) {
        lessonBanner.classList.add('hidden');
        lessonBanner.classList.remove('lesson-final');
    }
}

function updateNextLessonLabel() {
    const span = nextLessonBtn ? nextLessonBtn.querySelector('span') : null;
    if (!span) return;
    if (assessmentMode) {
        span.innerText = 'view AI coach';
        return;
    }
    if (activeLesson) {
        if (pathMode && window.GatorPath) {
            const nextEntry = window.GatorPath.getNextPathLesson(activeLesson.id);
            span.innerText = nextEntry ? 'continue path' : (activeLesson.final ? 'finish path' : 'finish module');
            return;
        }
        const track = allLessons().filter(l => l.track === activeLesson.track);
        const idx = track.findIndex(l => l.id === activeLesson.id);
        if (idx >= 0 && idx === track.length - 1) {
            span.innerText = activeLesson.final ? 'finish test' : 'finish module';
        } else {
            span.innerText = 'next lesson';
        }
    } else {
        span.innerText = 'next lesson';
    }
}

// Restore free-practice settings (used when exiting a lesson).
function exitLesson() {
    activeLesson = null;
    lessonKeys = null;
    pathMode = false;
    assessmentMode = false;
    testMode = 'time';
    try { history.replaceState(null, '', window.location.pathname); } catch (e) {}
    try {
        const savedDifficulty = localStorage.getItem('gatortype-difficulty') || 'easy';
        if (['easy', 'medium', 'hard', 'super'].includes(savedDifficulty)) currentDifficulty = savedDifficulty;
        document.querySelectorAll('#difficulty-options .config-btn').forEach(b =>
            b.classList.toggle('active', b.dataset.difficulty === currentDifficulty));
    } catch (e) {}
    // Reflect 'time' mode in the mode toggles.
    document.querySelectorAll('.mode-toggles .config-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.mode === 'time'));
    if (timeOptions) timeOptions.classList.remove('hidden');
    if (wordOptions) wordOptions.classList.add('hidden');
    initTest();
}

function calculateResults() {
    // Use the actual elapsed time so WPM is correct in both time and words modes.
    const elapsedMs = stats.startTime ? (Date.now() - stats.startTime) : 0;
    const timeInMinutes = elapsedMs / 60000;
    let wpm = timeInMinutes > 0 ? Math.round((stats.correctChars / 5) / timeInMinutes) : 0;
    if (isNaN(wpm) || wpm < 0) wpm = 0;
    
    const totalCharsTyped = stats.correctChars + stats.incorrectChars + stats.extraChars;
    let accuracy = 0;
    if (totalCharsTyped > 0) {
        accuracy = Math.round((stats.correctChars / totalCharsTyped) * 100);
    }
    
    const typeLabel = testMode === 'time' ? `time ${testDuration}s` : `words ${testWordCount}`;
    document.getElementById('result-wpm').innerText = wpm;
    document.getElementById('result-acc').innerText = `${accuracy}%`;
    document.getElementById('stat-type').innerText = typeLabel;
    document.getElementById('stat-chars').innerText = `${stats.correctChars}/${stats.incorrectChars}/${stats.extraChars}/${stats.missedChars}`;

    renderPathResult(wpm, accuracy);

    // Persist locally so the Learn page can detect the user's level/tier,
    // even when not signed in.
    storeWpmResult(wpm);
    storeSkillProfile();

    // A skill assessment also records a coach snapshot (baseline / progress layer).
    if (assessmentMode) {
        storeCoachSnapshot(computeAssessmentSnapshot(wpm, accuracy));
    }

    // Save to Supabase if Auth is configured
    if (window.saveStatsToSupabase) {
        const finalWpm = isNaN(wpm) || wpm < 0 ? 0 : wpm;
        window.saveStatsToSupabase(finalWpm, accuracy, totalCharsTyped);
    }
}

function renderPathResult(wpm, accuracy) {
    const el = document.getElementById('path-result');
    if (!el) return;
    el.classList.add('hidden');
    el.innerHTML = '';
    if (!activeLesson || !window.GatorPath) return;

    const outcome = window.GatorPath.recordLessonResult(activeLesson.id, { wpm, accuracy });
    const tier = outcome.tier;
    const unlocked = tier !== 'none';
    const nextEntry = unlocked ? window.GatorPath.getNextPathLesson(activeLesson.id) : null;

    let html = '<div class="path-result-inner">';
    if (tier !== 'none') {
        html += '<div class="path-result-badge path-result-badge-' + tier + '">' +
            '<i class="fa-solid ' + window.GatorPath.badgeIcon(tier) + '"></i>' +
            '<span>' + window.GatorPath.badgeLabel(tier) + ' badge' +
            (outcome.upgraded ? ' earned!' : ' kept') + '</span></div>';
        html += '<p class="path-result-msg">' + window.GatorPath.tierMessage(tier, outcome.upgraded) + '</p>';
    } else {
        html += '<div class="path-result-badge path-result-badge-fail">' +
            '<i class="fa-solid fa-rotate-right"></i><span>Try again</span></div>';
        html += '<p class="path-result-msg">' + window.GatorPath.tierMessage('none', false) + '</p>';
    }

    if (window.GatorPath.hasEliteBadge()) {
        html += '<p class="path-result-elite"><i class="fa-solid fa-crown"></i> Elite Gator — full path complete!</p>';
    } else if (unlocked && nextEntry) {
        html += '<p class="path-result-next">Unlocked: <strong>' + nextEntry.title + '</strong></p>';
    } else if (unlocked && !nextEntry && activeLesson.id === 'sp-el-final') {
        html += '<p class="path-result-next">Final lesson complete — check Learn for your crown!</p>';
    }

    html += '</div>';
    el.innerHTML = html;
    el.classList.remove('hidden');
}

// Track WPM history (best + recent results) in localStorage for the Learn page.
function storeWpmResult(wpm) {
    if (!wpm || wpm <= 0) return;
    try {
        const best = parseInt(localStorage.getItem('gatortype-best-wpm') || '0', 10);
        if (wpm > best) localStorage.setItem('gatortype-best-wpm', String(wpm));
        let hist = [];
        try { hist = JSON.parse(localStorage.getItem('gatortype-wpm-history') || '[]'); } catch (e) {}
        if (!Array.isArray(hist)) hist = [];
        hist.push(wpm);
        if (hist.length > 20) hist = hist.slice(-20);
        localStorage.setItem('gatortype-wpm-history', JSON.stringify(hist));
    } catch (e) { /* localStorage unavailable */ }
}

// Merge this test's per-category tally into the cumulative skill profile used
// by the AI Coach. Counters are gently capped so the profile tracks recent
// ability rather than being dominated by ancient tests.
function storeSkillProfile() {
    if (!skillTally || skillTally.total <= 0) return;
    const CAP = 6000;
    try {
        let p = {};
        try { p = JSON.parse(localStorage.getItem('gatortype-skill-profile') || '{}'); } catch (e) {}
        if (!p || typeof p !== 'object') p = {};

        const merge = (key, attempts, correct) => {
            const prev = Array.isArray(p[key]) ? p[key] : [0, 0];
            let a = prev[0] + attempts;
            let c = prev[1] + correct;
            if (a > CAP) { const f = CAP / a; a = Math.round(a * f); c = Math.round(c * f); }
            p[key] = [a, c];
        };

        merge('overall', skillTally.total, skillTally.correct);
        merge('numbers', skillTally.numbers[0], skillTally.numbers[1]);
        merge('punctuation', skillTally.punctuation[0], skillTally.punctuation[1]);
        merge('symbols', skillTally.symbols[0], skillTally.symbols[1]);
        merge('letters', skillTally.letters[0], skillTally.letters[1]);
        p.updatedAt = Date.now();

        localStorage.setItem('gatortype-skill-profile', JSON.stringify(p));
    } catch (e) { /* localStorage unavailable */ }
}

// Event Listeners
hiddenInput.addEventListener('input', handleInput);

wordsWrapper.addEventListener('click', focusInput);

document.addEventListener('keydown', (e) => {
    // Prevent default scrolling for space
    if(e.key === ' ' && document.activeElement !== hiddenInput) {
        e.preventDefault();
        focusInput();
    }
    // Prevent tabbing out
    if(e.key === 'Tab') {
        e.preventDefault();
        if (!resultsContainer.classList.contains('hidden')) {
            nextLessonBtn.focus();
        } else {
            restartBtn.focus();
        }
    }
});

hiddenInput.addEventListener('blur', () => {
    if(timeRemaining > 0 && isTyping) {
        wordsWrapper.classList.add('unfocused');
    } else if (!isTyping && typingContainer.classList.contains('hidden') === false) {
        wordsWrapper.classList.add('unfocused');
    }
});

restartBtn.addEventListener('click', () => {
    initTest();
    restartBtn.blur();
});

// "Next lesson" on the results screen loads a fresh exercise.
// In a lesson, it advances to the next lesson in the curriculum.
nextLessonBtn.addEventListener('click', () => {
    if (assessmentMode) {
        window.location.href = 'coach.html';
        return;
    }
    if (activeLesson) {
        if (pathMode && window.GatorPath) {
            const nextEntry = window.GatorPath.getNextPathLesson(activeLesson.id);
            if (nextEntry) {
                activeLesson = findLesson(nextEntry.id);
                try {
                    history.replaceState(null, '', '?lesson=' + encodeURIComponent(nextEntry.id) + '&path=1');
                } catch (e) {}
                initTest();
            } else {
                window.location.href = 'learn.html';
                return;
            }
        } else {
            const track = allLessons().filter(l => l.track === activeLesson.track);
            const idx = track.findIndex(l => l.id === activeLesson.id);
            const next = idx >= 0 ? track[idx + 1] : null;
            if (next) {
                activeLesson = next;
                try { history.replaceState(null, '', '?lesson=' + encodeURIComponent(next.id)); } catch (e) {}
                initTest();
            } else {
                window.location.href = 'learn.html';
                return;
            }
        }
    } else {
        initTest();
    }
    nextLessonBtn.blur();
});

if (lessonExitBtn) {
    lessonExitBtn.addEventListener('click', exitLesson);
}

timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        timeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        testDuration = parseInt(btn.dataset.time);
        initTest();
    });
});

wordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        wordBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        testWordCount = parseInt(btn.dataset.words);
        initTest();
    });
});

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        testMode = btn.dataset.mode;
        if (testMode === 'time') {
            timeOptions.classList.remove('hidden');
            wordOptions.classList.add('hidden');
        } else {
            timeOptions.classList.add('hidden');
            wordOptions.classList.remove('hidden');
        }
        initTest();
    });
});

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('typeflow-theme', theme); } catch (e) {}
    const label = document.getElementById('theme-label');
    if (label) label.innerText = theme;
}

// ----- Keycap sound engine (synthesized via Web Audio, no audio files) -----
function getAudioCtx() {
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.5;
        masterGain.connect(audioCtx.destination);
    }
    // Browsers start the context suspended until a user gesture.
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function getNoiseBuffer(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const len = Math.floor(ctx.sampleRate * 0.2);
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return noiseBuffer;
}

function noiseBurst(ctx, t, { duration, type = 'bandpass', freq, q = 1, gain = 0.4 }) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(t);
    src.stop(t + duration + 0.02);
}

function tone(ctx, t, { freq, type = 'triangle', duration, gain = 0.3, freqEnd }) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(t);
    osc.stop(t + duration + 0.02);
}

const soundProfiles = {
    typewriter(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.03, type: 'highpass', freq: 2000, gain: 0.55 });
        tone(ctx, t, { freq: 180, type: 'square', duration: 0.045, gain: 0.18 });
    },
    clicky(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.015, type: 'bandpass', freq: 3800, q: 1.5, gain: 0.5 });
        tone(ctx, t, { freq: 2300, type: 'square', duration: 0.012, gain: 0.08 });
        tone(ctx, t + 0.018, { freq: 1700, type: 'square', duration: 0.01, gain: 0.05 });
    },
    tactile(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.03, type: 'lowpass', freq: 1200, gain: 0.4 });
        tone(ctx, t, { freq: 300, type: 'triangle', duration: 0.05, gain: 0.2 });
    },
    creamy(ctx, t) {
        tone(ctx, t, { freq: 150, type: 'sine', duration: 0.08, gain: 0.4 });
        noiseBurst(ctx, t, { duration: 0.04, type: 'lowpass', freq: 800, gain: 0.22 });
    },
    pop(ctx, t) {
        tone(ctx, t, { freq: 420, freqEnd: 900, type: 'sine', duration: 0.07, gain: 0.32 });
    },
    soft(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.025, type: 'lowpass', freq: 500, gain: 0.32 });
    },
    thock(ctx, t) {
        tone(ctx, t, { freq: 110, type: 'sine', duration: 0.09, gain: 0.42 });
        noiseBurst(ctx, t, { duration: 0.05, type: 'lowpass', freq: 600, gain: 0.2 });
    },
    mechanical(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.02, type: 'highpass', freq: 2600, gain: 0.5 });
        tone(ctx, t, { freq: 220, type: 'square', duration: 0.05, gain: 0.2 });
        tone(ctx, t + 0.022, { freq: 140, type: 'square', duration: 0.04, gain: 0.12 });
    },
    marble(ctx, t) {
        tone(ctx, t, { freq: 90, type: 'sine', duration: 0.08, gain: 0.36 });
        noiseBurst(ctx, t, { duration: 0.03, type: 'lowpass', freq: 380, gain: 0.16 });
    },
    laser(ctx, t) {
        tone(ctx, t, { freq: 1300, freqEnd: 320, type: 'sawtooth', duration: 0.08, gain: 0.16 });
    },
    bubble(ctx, t) {
        tone(ctx, t, { freq: 300, freqEnd: 1250, type: 'sine', duration: 0.06, gain: 0.32 });
    },
    piano(ctx, t) {
        tone(ctx, t, { freq: 523.25, type: 'triangle', duration: 0.18, gain: 0.22 });
        tone(ctx, t, { freq: 1046.5, type: 'sine', duration: 0.12, gain: 0.07 });
    },
    typebar(ctx, t) {
        noiseBurst(ctx, t, { duration: 0.018, type: 'bandpass', freq: 3200, q: 2, gain: 0.5 });
        tone(ctx, t, { freq: 240, type: 'square', duration: 0.04, gain: 0.16 });
        noiseBurst(ctx, t + 0.05, { duration: 0.02, type: 'lowpass', freq: 900, gain: 0.2 });
    }
};

function playKeySound() {
    if (currentSound === 'off') return;
    const profile = soundProfiles[currentSound];
    if (!profile) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
        profile(ctx, ctx.currentTime);
    } catch (e) { /* ignore audio errors */ }
}

function initSettings() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsPanel = document.getElementById('settings-panel');
    const themeBtns = document.querySelectorAll('#theme-options .config-btn');
    if (!settingsBtn || !settingsPanel) return;

    let savedTheme = 'midnight';
    try { savedTheme = localStorage.getItem('typeflow-theme') || 'midnight'; } catch (e) {}
    applyTheme(savedTheme);
    themeBtns.forEach(b => b.classList.toggle('active', b.dataset.theme === savedTheme));

    const togglePanel = (open) => {
        const show = open ?? settingsPanel.classList.contains('hidden');
        settingsPanel.classList.toggle('hidden', !show);
        settingsBtn.setAttribute('aria-expanded', String(show));
    };

    settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePanel();
    });

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyTheme(btn.dataset.theme);
        });
    });

    // Keycap sound selection
    const soundBtns = document.querySelectorAll('#sound-options .config-btn');
    let savedSound = 'off';
    try { savedSound = localStorage.getItem('gatortype-sound') || 'off'; } catch (e) {}
    if (!soundProfiles[savedSound] && savedSound !== 'off') savedSound = 'off';
    currentSound = savedSound;
    soundBtns.forEach(b => b.classList.toggle('active', b.dataset.sound === savedSound));

    soundBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            soundBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSound = btn.dataset.sound;
            try { localStorage.setItem('gatortype-sound', currentSound); } catch (e) {}
            playKeySound(); // preview the selected sound
        });
    });

    // Difficulty selection
    const difficultyBtns = document.querySelectorAll('#difficulty-options .config-btn');
    let savedDifficulty = 'easy';
    try { savedDifficulty = localStorage.getItem('gatortype-difficulty') || 'easy'; } catch (e) {}
    if (!['easy', 'medium', 'hard', 'super'].includes(savedDifficulty)) savedDifficulty = 'easy';
    currentDifficulty = savedDifficulty;
    difficultyBtns.forEach(b => b.classList.toggle('active', b.dataset.difficulty === savedDifficulty));

    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            difficultyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDifficulty = btn.dataset.difficulty;
            try { localStorage.setItem('gatortype-difficulty', currentDifficulty); } catch (e) {}
            initTest(); // restart with content for the new difficulty
        });
    });

    // Language selection
    const languageBtns = document.querySelectorAll('#language-options .config-btn');
    let savedLanguage = 'english';
    try { savedLanguage = localStorage.getItem('gatortype-language') || 'english'; } catch (e) {}
    if (!wordLists[savedLanguage]) savedLanguage = 'english';
    currentLanguage = savedLanguage;
    languageBtns.forEach(b => b.classList.toggle('active', b.dataset.language === savedLanguage));

    languageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            languageBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLanguage = btn.dataset.language;
            try { localStorage.setItem('gatortype-language', currentLanguage); } catch (e) {}
            initTest(); // restart with words from the new language
        });
    });

    document.addEventListener('click', (e) => {
        if (!settingsPanel.classList.contains('hidden') && !e.target.closest('.settings-wrapper')) {
            togglePanel(false);
        }
    });
}

// Visual aid settings: enable/disable + transparency for the keyboard and hands.
function initVisualAids() {
    // Color-coding toggle: when off, the keyboard and fingers lose their per-finger colors.
    const colorToggle = document.getElementById('aid-color-toggle');
    if (colorToggle) {
        let colorOn = true;
        try {
            const saved = localStorage.getItem('gatortype-aid-color');
            if (saved !== null) colorOn = saved === '1';
        } catch (e) {}
        const applyColor = () => {
            document.body.classList.toggle('no-aid-color', !colorOn);
            colorToggle.checked = colorOn;
        };
        applyColor();
        colorToggle.addEventListener('change', () => {
            colorOn = colorToggle.checked;
            try { localStorage.setItem('gatortype-aid-color', colorOn ? '1' : '0'); } catch (e) {}
            applyColor();
        });
    }

    const aids = [
        { el: document.getElementById('key-board'), toggle: 'aid-keyboard-toggle', slider: 'aid-keyboard-opacity', onKey: 'gatortype-aid-kb', opKey: 'gatortype-aid-kb-op', defOn: true, defOp: 50 },
        { el: document.getElementById('visual-aid'), toggle: 'aid-fingers-toggle', slider: 'aid-fingers-opacity', onKey: 'gatortype-aid-fg', opKey: 'gatortype-aid-fg-op', defOn: true, defOp: 100 },
    ];

    aids.forEach(aid => {
        const toggle = document.getElementById(aid.toggle);
        const slider = document.getElementById(aid.slider);
        if (!aid.el || !toggle || !slider) return;

        let on = aid.defOn;
        let op = aid.defOp;
        try {
            const savedOn = localStorage.getItem(aid.onKey);
            if (savedOn !== null) on = savedOn === '1';
            const savedOp = parseInt(localStorage.getItem(aid.opKey), 10);
            if (!isNaN(savedOp)) op = Math.min(100, Math.max(10, savedOp));
        } catch (e) {}

        const apply = () => {
            aid.el.style.display = on ? '' : 'none';
            aid.el.style.opacity = (op / 100).toString();
            slider.disabled = !on;
            toggle.checked = on;
            slider.value = String(op);
        };
        apply();

        toggle.addEventListener('change', () => {
            on = toggle.checked;
            try { localStorage.setItem(aid.onKey, on ? '1' : '0'); } catch (e) {}
            apply();
        });

        slider.addEventListener('input', () => {
            op = parseInt(slider.value, 10) || aid.defOp;
            try { localStorage.setItem(aid.opKey, String(op)); } catch (e) {}
            aid.el.style.opacity = (op / 100).toString();
        });
    });
}

// Init
buildKeyboard();
initSettings();
initVisualAids();

// If launched from the Learn page (index.html?lesson=<id>), start that lesson.
// If launched from the Coach page (index.html?assess=1), run the skill assessment.
(function initFromURL() {
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('assess') === '1') {
            assessmentMode = true;
            return;
        }
        pathMode = params.get('path') === '1';
        const id = params.get('lesson');
        if (id) {
            if (window.GatorPath && !window.GatorPath.isLessonUnlocked(id)) {
                const cont = window.GatorPath.getContinueLesson();
                if (cont) activeLesson = findLesson(cont.id);
            } else {
                activeLesson = findLesson(id);
            }
        } else if (pathMode && window.GatorPath) {
            const cont = window.GatorPath.getContinueLesson();
            if (cont) activeLesson = findLesson(cont.id);
        }
    } catch (e) { /* ignore */ }
})();

window.onload = initTest;
