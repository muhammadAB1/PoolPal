/**
 * Learn tab curriculum: 12 chapters, 57 lessons, 4 cards per lesson.
 * Content is bilingual (English and Spain Spanish).
 *
 * Chapter ids (C01–C12) and lesson ids (L01–L57) are stable: keep them
 * when editing text, because saved progress and bookmarks use them.
 *
 * Images: chapter ids match learnChapterImages and diagram `kind`s match
 * learnDiagramImages in constants/images.ts.
 */

// ─── Types ───────────────────────────────────────────────────────────────────

/** Language keys used inside the curriculum content. */
export type LearnLocale = 'en' | 'es-ES';

/** One piece of text in both languages. */
export type Localized = Record<LearnLocale, string>;

export type LearnChapter = {
  id: string;
  title: Localized;
  /** Lesson ids in reading order. */
  lessons: string[];
  description: Localized;
};

export type LearnCard = {
  index: number;
  title: string;
  body: string;
};

/** One small picture on a card, with its caption in both languages. */
export type LearnDiagram = Localized & {
  /** Key in learnDiagramImages, e.g. "skimmer". */
  kind: string;
};

export type LearnLesson = {
  id: string;
  chapterId: string;
  title: Localized;
  /** Exactly 4 cards per language. */
  cards: Record<LearnLocale, LearnCard[]>;
  description: Localized;
  /** One list of diagrams per card (same order as cards). */
  illustrations: LearnDiagram[][];
};

// ─── Chapters ────────────────────────────────────────────────────────────────

export const chapters: LearnChapter[] = [
  {
    id: "C01",
    title: {
      en: "Get to Know Your Pool",
      "es-ES": "Conoce bien tu piscina"
    },
    lessons: [
      "L01",
      "L02",
      "L03",
      "L04",
      "L05"
    ],
    description: {
      en: "Learn what a normal pool looks and sounds like, what to watch for on a quick walk around, and how to start a weekly care routine.",
      "es-ES": "Aprende qué aspecto y sonido son normales en tu piscina, en qué fijarte al dar una vuelta y cómo empezar una rutina semanal."
    }
  },
  {
    id: "C02",
    title: {
      en: "Meet Your Pool",
      "es-ES": "Conoce tu piscina"
    },
    lessons: [
      "L06",
      "L07",
      "L08",
      "L09"
    ],
    description: {
      en: "Follow the water through the skimmer, pump, and filter, and learn how your pool keeps it clean.",
      "es-ES": "Sigue el agua por el skimmer, la bomba y el filtro, y descubre cómo se mantiene limpia."
    }
  },
  {
    id: "C03",
    title: {
      en: "Your First Water Test",
      "es-ES": "Tu primera prueba de agua"
    },
    lessons: [
      "L10",
      "L11",
      "L12",
      "L13",
      "L14"
    ],
    description: {
      en: "Learn how to take your first water test and understand the numbers before adding anything.",
      "es-ES": "Aprende a hacer tu primer análisis y a entender los resultados antes de añadir un producto."
    }
  },
  {
    id: "C04",
    title: {
      en: "Your First Weekly Routine",
      "es-ES": "Tu primera rutina semanal"
    },
    lessons: [
      "L15",
      "L16",
      "L17",
      "L18",
      "L19"
    ],
    description: {
      en: "Build a simple weekly routine for testing the water, removing dirt, and checking that the water moves normally.",
      "es-ES": "Crea una rutina semanal para analizar el agua, retirar la suciedad y comprobar que el agua circula con normalidad."
    }
  },
  {
    id: "C05",
    title: {
      en: "Spot Problems Early",
      "es-ES": "Detecta problemas a tiempo"
    },
    lessons: [
      "L20",
      "L21",
      "L22",
      "L23"
    ],
    description: {
      en: "Notice early changes in water color, clarity, and the pool surface so you know what to check next.",
      "es-ES": "Detecta pronto los cambios de color, claridad y aspecto del revestimiento para saber qué comprobar después."
    }
  },
  {
    id: "C06",
    title: {
      en: "Understand Your Water",
      "es-ES": "Entiende los valores del agua"
    },
    lessons: [
      "L24",
      "L25",
      "L26",
      "L27",
      "L28",
      "L29"
    ],
    description: {
      en: "See how chlorine, pH, and the other readings work together and why one number rarely tells the whole story.",
      "es-ES": "Descubre cómo se relacionan el cloro, el pH y los demás valores, y por qué una sola cifra rara vez explica todo."
    }
  },
  {
    id: "C07",
    title: {
      en: "Fix Common Water Problems",
      "es-ES": "Resuelve problemas del agua"
    },
    lessons: [
      "L30",
      "L31",
      "L32",
      "L33",
      "L34",
      "L35"
    ],
    description: {
      en: "Work through cloudy water, green water, stains, foam, and strong smells by checking clues before choosing a fix.",
      "es-ES": "Aprende a investigar el agua turbia o verde, las manchas, la espuma y los olores fuertes antes de elegir una solución."
    }
  },
  {
    id: "C08",
    title: {
      en: "Pumps, Filters, and Water Flow",
      "es-ES": "Bombas, filtros y caudal"
    },
    lessons: [
      "L36",
      "L37",
      "L38",
      "L39",
      "L40"
    ],
    description: {
      en: "Learn what your pump and filter should be doing and what you can check from the outside if the flow changes.",
      "es-ES": "Aprende cómo deberían funcionar la bomba y el filtro y qué puedes revisar desde fuera si cambia el caudal."
    }
  },
  {
    id: "C09",
    title: {
      en: "Saltwater Pools and Bromine",
      "es-ES": "Piscinas de sal y bromo"
    },
    lessons: [
      "L41",
      "L42",
      "L43",
      "L44"
    ],
    description: {
      en: "Learn how a salt system makes chlorine and why pools or spas that use bromine need different checks.",
      "es-ES": "Descubre cómo un clorador salino produce cloro y por qué las piscinas o spas con bromo necesitan otras comprobaciones."
    }
  },
  {
    id: "C10",
    title: {
      en: "Weather, Travel, and Seasonal Care",
      "es-ES": "Clima, viajes y estaciones"
    },
    lessons: [
      "L45",
      "L46",
      "L47",
      "L48",
      "L49"
    ],
    description: {
      en: "Know what to check after storms, heavy use, trips, and cold weather.",
      "es-ES": "Aprende qué revisar tras tormentas, mucho uso, viajes y episodios de frío."
    }
  },
  {
    id: "C11",
    title: {
      en: "Protect Your Pool and Save Money",
      "es-ES": "Cuida tu piscina y ahorra"
    },
    lessons: [
      "L50",
      "L51",
      "L52",
      "L53"
    ],
    description: {
      en: "Protect the pool finish and equipment while avoiding products and repairs you may not need.",
      "es-ES": "Cuida el revestimiento y el equipo para evitar productos o reparaciones que quizá no necesites."
    }
  },
  {
    id: "C12",
    title: {
      en: "Become a Confident Pool Owner",
      "es-ES": "Cuida tu piscina con confianza"
    },
    lessons: [
      "L54",
      "L55",
      "L56",
      "L57"
    ],
    description: {
      en: "Use your pool size, product labels, and test history to make more informed care decisions.",
      "es-ES": "Usa el volumen de tu piscina, las etiquetas y el historial de análisis para decidir mejor cómo cuidarla."
    }
  }
];

// ─── Lessons ─────────────────────────────────────────────────────────────────

export const lessons: LearnLesson[] = [
  {
    id: "L01",
    chapterId: "C01",
    title: {
      en: "Your Two-Minute Pool Check",
      "es-ES": "Tu revisión de dos minutos"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Look at the water",
          body: "Look for water that’s hazier than usual, a new tint, foam on the surface, or floating leaves."
        },
        {
          index: 1,
          title: "Check the waterline",
          body: "Find the skimmer, the rectangular opening where surface water leaves the pool. The water often sits around halfway up the opening. Use your pool’s marked level if it differs."
        },
        {
          index: 2,
          title: "Scan the equipment",
          body: "Look for drips at pipe joints, puddles around the pump or filter, and a new rattling or grinding sound. Make these checks from the outside."
        },
        {
          index: 3,
          title: "Notice the return jets",
          body: "Return jets are the outlets in the wall where water comes back into the pool. From the deck, look for weaker movement or a steady stream of bubbles you don’t usually see."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Mira el agua",
          body: "Fíjate si el agua está más turbia de lo normal, ha cambiado de color o tiene espuma u hojas flotando."
        },
        {
          index: 1,
          title: "Comprueba el nivel",
          body: "Localiza el skimmer, la abertura rectangular por donde sale el agua de la superficie. El nivel suele quedar hacia la mitad. Si tu piscina tiene otra marca, usa esa."
        },
        {
          index: 2,
          title: "Mira los equipos",
          body: "Busca goteos en las uniones, charcos alrededor de la bomba o el filtro y ruidos nuevos, como traqueteos o chirridos. Haz estas comprobaciones desde fuera."
        },
        {
          index: 3,
          title: "Observa las boquillas",
          body: "Las boquillas de retorno están en la pared y devuelven el agua a la piscina. Desde el borde, fíjate si el agua sale con menos fuerza o si aparecen burbujas continuas."
        }
      ]
    },
    description: {
      en: "Take a two-minute walk around the pool and learn what to keep an eye on as a new owner, from water clarity and level to how the pump sounds and the jets flow.",
      "es-ES": "Da una vuelta de dos minutos a la piscina y aprende en qué fijarte si es tu primera piscina, desde la claridad y el nivel hasta el ruido de la bomba y el caudal de las boquillas."
    },
    illustrations: [
      [
        {
          kind: "clear",
          en: "Clear water",
          "es-ES": "Agua clara"
        },
        {
          kind: "haze",
          en: "Haze",
          "es-ES": "Turbidez"
        },
        {
          kind: "green",
          en: "Color change",
          "es-ES": "Cambio de color"
        },
        {
          kind: "foam",
          en: "Foam",
          "es-ES": "Espuma"
        },
        {
          kind: "leaves",
          en: "Leaves",
          "es-ES": "Hojas"
        }
      ],
      [
        {
          kind: "skimmerLow",
          en: "Below the opening",
          "es-ES": "Por debajo de la abertura"
        },
        {
          kind: "skimmer",
          en: "Around halfway",
          "es-ES": "Hacia la mitad"
        },
        {
          kind: "skimmerHigh",
          en: "Near the top",
          "es-ES": "Cerca del borde superior"
        }
      ],
      [
        {
          kind: "leak",
          en: "Drips at pipe joints",
          "es-ES": "Goteo en las uniones"
        },
        {
          kind: "puddle",
          en: "New puddles",
          "es-ES": "Charcos nuevos"
        },
        {
          kind: "pumpNoise",
          en: "Unusual pump noise",
          "es-ES": "Ruido extraño en la bomba"
        }
      ],
      [
        {
          kind: "jet",
          en: "Steady flow",
          "es-ES": "Caudal constante"
        },
        {
          kind: "jetWeak",
          en: "Weak flow",
          "es-ES": "Caudal débil"
        },
        {
          kind: "bubbles",
          en: "Ongoing bubbles",
          "es-ES": "Burbujas continuas"
        }
      ]
    ]
  },
  {
    id: "L02",
    chapterId: "C01",
    title: {
      en: "Make a Useful Pool Profile",
      "es-ES": "Crea una ficha útil de tu piscina"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Pick the right sanitizer",
          body: "Record chlorine, saltwater chlorine, or bromine. For salt pools, note whether the salt cell works."
        },
        {
          index: 1,
          title: "Add the pool size",
          body: "Find the builder's volume, or measure and estimate it. Label estimates so you do not treat them as exact."
        },
        {
          index: 2,
          title: "Record your equipment",
          body: "Save the pump, filter, and salt-cell brands or model numbers. A photo of each label works."
        },
        {
          index: 3,
          title: "Keep a normal snapshot",
          body: "Save your usual pump schedule, filter pressure if available, and a clear-water photo for later comparison."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Elige el desinfectante",
          body: "Anota si usas cloro, cloración salina o bromo. Si tienes sal, indica si funciona la célula."
        },
        {
          index: 1,
          title: "Añade el volumen",
          body: "Busca los litros del constructor o calcula una estimación. Señala si es una cifra aproximada."
        },
        {
          index: 2,
          title: "Guarda los equipos",
          body: "Apunta marca y modelo de bomba, filtro y clorador. Puedes hacer una foto de cada etiqueta."
        },
        {
          index: 3,
          title: "Guarda cómo es normalmente",
          body: "Anota el horario de bomba, la presión habitual del filtro y una foto del agua limpia."
        }
      ]
    },
    description: {
      en: "Write down how you disinfect the water, how much water the pool holds, and which equipment you have so you can look up the right instructions.",
      "es-ES": "Anota cómo desinfectas el agua, cuánta cabe y qué equipos tienes para poder buscar las instrucciones correctas."
    },
    illustrations: [
      [
        {
          kind: "bottle",
          en: "Manual chlorine",
          "es-ES": "Cloro manual"
        },
        {
          kind: "saltCell",
          en: "Salt system",
          "es-ES": "Cloración salina"
        },
        {
          kind: "testBr",
          en: "Bromine",
          "es-ES": "Bromo"
        }
      ],
      [
        {
          kind: "measure",
          en: "Find your pool volume",
          "es-ES": "Busca el volumen de tu piscina"
        },
        {
          kind: "clipboard",
          en: "Mark an estimate",
          "es-ES": "Indica si es una estimación"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Find the model label",
          "es-ES": "Localiza la etiqueta del modelo"
        },
        {
          kind: "camera",
          en: "Take a clear photo",
          "es-ES": "Haz una foto clara"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Usual pump hours",
          "es-ES": "Horario habitual"
        },
        {
          kind: "gauge",
          en: "Usual pressure",
          "es-ES": "Presión habitual"
        },
        {
          kind: "camera",
          en: "Clear-water photo",
          "es-ES": "Foto del agua clara"
        }
      ]
    ]
  },
  {
    id: "L03",
    chapterId: "C01",
    title: {
      en: "Learn Your Pool's Normal",
      "es-ES": "Aprende cómo funciona normalmente"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Learn the pump sound",
          body: "Listen when it is working well. A new grinding sound or repeated shutoff is not normal."
        },
        {
          index: 1,
          title: "Learn the return flow",
          body: "Feel or look at the jets from a safe spot. Compare future flow with today's normal."
        },
        {
          index: 2,
          title: "Note clean filter pressure",
          body: "If your filter has a gauge, write down its reading after proper cleaning at the same pump speed."
        },
        {
          index: 3,
          title: "Know what runs when",
          body: "Check your set pump hours. A quiet pump outside its scheduled time may be normal."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Escucha la bomba",
          body: "Fíjate en su sonido cuando va bien. Un chirrido nuevo o paradas frecuentes no son normales."
        },
        {
          index: 1,
          title: "Observa el caudal",
          body: "Mira la fuerza de las boquillas desde un lugar seguro. Te servirá para comparar más adelante."
        },
        {
          index: 2,
          title: "Anota la presión limpia",
          body: "Si hay manómetro, apunta el valor después de limpiar bien el filtro, con la bomba a la misma velocidad."
        },
        {
          index: 3,
          title: "Comprueba el horario",
          body: "Mira a qué horas debería funcionar. Que esté apagada fuera de ese horario puede ser normal."
        }
      ]
    },
    description: {
      en: "Get familiar with the usual pump sound, jet flow, filter pressure, and schedule so a change is easier to spot.",
      "es-ES": "Fíjate en el sonido habitual de la bomba, el caudal, la presión del filtro y el horario para detectar mejor cualquier cambio."
    },
    illustrations: [
      [
        {
          kind: "pump",
          en: "Usual running sound",
          "es-ES": "Sonido habitual"
        },
        {
          kind: "pumpNoise",
          en: "New grinding or cutouts",
          "es-ES": "Chirridos o paradas nuevas"
        }
      ],
      [
        {
          kind: "jet",
          en: "Look from the deck",
          "es-ES": "Mira desde el borde"
        },
        {
          kind: "jetWeak",
          en: "Compare with your usual flow",
          "es-ES": "Compara con el caudal habitual"
        }
      ],
      [
        {
          kind: "filter",
          en: "Start with a clean filter",
          "es-ES": "Empieza con el filtro limpio"
        },
        {
          kind: "gauge",
          en: "Read the pressure gauge",
          "es-ES": "Lee el manómetro"
        },
        {
          kind: "clipboard",
          en: "Record it at the same pump speed",
          "es-ES": "Anótala a la misma velocidad de la bomba"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Check the timer schedule",
          "es-ES": "Consulta el horario"
        },
        {
          kind: "pump",
          en: "Compare it with when the pump runs",
          "es-ES": "Compáralo con el funcionamiento de la bomba"
        }
      ]
    ]
  },
  {
    id: "L04",
    chapterId: "C01",
    title: {
      en: "Set a Weekly Care Plan",
      "es-ES": "Prepara tu rutina semanal"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Pick a service day",
          body: "Choose one day each week for a full pool check. Add a reminder in Pool Tonic."
        },
        {
          index: 1,
          title: "Test before chemicals",
          body: "Check sanitizer and pH, plus any other readings that are due. Record results before making changes."
        },
        {
          index: 2,
          title: "Clean what needs it",
          body: "Skim leaves, brush trouble spots, vacuum dirt, and empty baskets using the equipment's safe steps."
        },
        {
          index: 3,
          title: "Leave with a plan",
          body: "Note anything unusual and set an extra check if needed. A weekly visit does not cover every swim day."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Elige un día fijo",
          body: "Reserva un día a la semana para revisar la piscina. Pon un recordatorio en Pool Tonic."
        },
        {
          index: 1,
          title: "Mide antes de añadir",
          body: "Comprueba desinfectante y pH, más los valores que toquen. Anótalos antes de corregir nada."
        },
        {
          index: 2,
          title: "Limpia lo necesario",
          body: "Retira hojas, cepilla zonas difíciles, aspira suciedad y vacía cestos siguiendo las instrucciones del equipo."
        },
        {
          index: 3,
          title: "Termina con un plan",
          body: "Anota cualquier cambio y programa otra revisión si hace falta. La visita semanal no cubre todos los baños."
        }
      ]
    },
    description: {
      en: "Pick a weekly care day and get into the habit of testing first, cleaning what needs it, and writing down what to check again.",
      "es-ES": "Elige un día semanal, analiza primero el agua, limpia lo que haga falta y apunta qué conviene volver a comprobar."
    },
    illustrations: [
      [
        {
          kind: "calendar",
          en: "Choose one weekly care day",
          "es-ES": "Elige un día fijo a la semana"
        },
        {
          kind: "bell",
          en: "Set a reminder",
          "es-ES": "Pon un recordatorio"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Measure first",
          "es-ES": "Mide primero"
        },
        {
          kind: "clipboard",
          en: "Record what you measured",
          "es-ES": "Anota los resultados"
        },
        {
          kind: "bottle",
          en: "Use readings to decide",
          "es-ES": "Decide según los valores"
        }
      ],
      [
        {
          kind: "net",
          en: "Skim leaves",
          "es-ES": "Retira hojas"
        },
        {
          kind: "brush",
          en: "Brush trouble spots",
          "es-ES": "Cepilla las zonas difíciles"
        },
        {
          kind: "vacuum",
          en: "Lift settled dirt",
          "es-ES": "Aspira la suciedad"
        },
        {
          kind: "basket",
          en: "Check baskets",
          "es-ES": "Revisa los cestos"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Note anything unusual",
          "es-ES": "Apunta cualquier cambio"
        },
        {
          kind: "calendar",
          en: "Plan a follow-up check",
          "es-ES": "Planifica una nueva revisión"
        }
      ]
    ]
  },
  {
    id: "L05",
    chapterId: "C01",
    title: {
      en: "Take a Reliable Sample",
      "es-ES": "Toma una buena muestra"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Use a normal spot",
          body: "Sample away from return jets and skimmers. Follow your kit's depth instructions."
        },
        {
          index: 1,
          title: "Test it soon",
          body: "Test water right after taking the sample. Waiting in sun or heat may change what you read."
        },
        {
          index: 2,
          title: "Follow the timer",
          body: "Read strips and color tests when the kit says. Early or late colors can be wrong."
        },
        {
          index: 3,
          title: "Repeat strange numbers",
          body: "If a result is far from normal, test again before buying or adding anything."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Busca un punto normal",
          body: "Toma el agua lejos de las boquillas y del skimmer. Sigue la profundidad indicada por tu kit."
        },
        {
          index: 1,
          title: "Analiza enseguida",
          body: "Haz la prueba justo después de coger el agua. El sol o el calor pueden cambiar la muestra."
        },
        {
          index: 2,
          title: "Respeta el tiempo",
          body: "Lee los colores cuando diga el kit. Si lo haces antes o después, puede salir mal."
        },
        {
          index: 3,
          title: "Repite valores extraños",
          body: "Si un resultado se aleja mucho de lo normal, repite antes de comprar o echar productos."
        }
      ]
    },
    description: {
      en: "Learn where to scoop the water, when to read the test, and what to do if a result surprises you.",
      "es-ES": "Aprende de dónde coger el agua, cuándo leer el resultado y qué hacer si sale un valor extraño."
    },
    illustrations: [
      [
        {
          kind: "sampleSpot",
          en: "Sample away from jets and skimmers",
          "es-ES": "Toma la muestra lejos de boquillas y skimmers"
        },
        {
          kind: "sample",
          en: "Use the depth in your kit instructions",
          "es-ES": "Usa la profundidad que indica el kit"
        }
      ],
      [
        {
          kind: "sample",
          en: "Fresh sample",
          "es-ES": "Muestra recién tomada"
        },
        {
          kind: "clock",
          en: "Test it promptly",
          "es-ES": "Analízala enseguida"
        }
      ],
      [
        {
          kind: "strip",
          en: "Use your kit’s color chart",
          "es-ES": "Usa la escala de tu kit"
        },
        {
          kind: "clock",
          en: "Read at the stated time",
          "es-ES": "Lee en el momento indicado"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Surprising result?",
          "es-ES": "¿Resultado extraño?"
        },
        {
          kind: "sample",
          en: "Take a new sample",
          "es-ES": "Toma una muestra nueva"
        },
        {
          kind: "repeat",
          en: "Repeat the test before acting",
          "es-ES": "Repite la prueba antes de actuar"
        }
      ]
    ]
  },
  {
    id: "L06",
    chapterId: "C02",
    title: {
      en: "Where the Water Goes",
      "es-ES": "Por dónde va el agua"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Water moves",
          body: "Water leaves the pool, gets cleaned, and comes back."
        },
        {
          index: 1,
          title: "Skimmer",
          body: "This opening catches leaves and dirt on top of the water."
        },
        {
          index: 2,
          title: "Pump and filter",
          body: "The pump moves water. The filter traps dirt."
        },
        {
          index: 3,
          title: "Return jets",
          body: "Cleaned water flows back into the pool through these openings."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El agua se mueve",
          body: "El agua sale de la piscina, se limpia y vuelve."
        },
        {
          index: 1,
          title: "Skimmer",
          body: "Esta abertura recoge hojas y suciedad de la superficie."
        },
        {
          index: 2,
          title: "Bomba y filtro",
          body: "La bomba mueve el agua. El filtro atrapa suciedad."
        },
        {
          index: 3,
          title: "Boquillas de retorno",
          body: "El agua filtrada vuelve a la piscina por estas salidas."
        }
      ]
    },
    description: {
      en: "Trace how water leaves the pool, passes through the equipment, and comes back through the wall jets.",
      "es-ES": "Sigue el recorrido del agua cuando sale de la piscina, pasa por el equipo y vuelve por las boquillas de la pared."
    },
    illustrations: [
      [
        {
          kind: "flowLoop",
          en: "Water’s path through the system",
          "es-ES": "Recorrido del agua por el equipo"
        }
      ],
      [
        {
          kind: "skimmer",
          en: "Surface water enters here",
          "es-ES": "El agua de la superficie entra aquí"
        },
        {
          kind: "basket",
          en: "Leaves are caught here",
          "es-ES": "Las hojas quedan aquí"
        }
      ],
      [
        {
          kind: "pump",
          en: "Pump moves water",
          "es-ES": "La bomba mueve el agua"
        },
        {
          kind: "filter",
          en: "Filter traps dirt",
          "es-ES": "El filtro atrapa la suciedad"
        }
      ],
      [
        {
          kind: "jet",
          en: "Water returns through wall outlets",
          "es-ES": "El agua vuelve por las boquillas de la pared"
        }
      ]
    ]
  },
  {
    id: "L07",
    chapterId: "C02",
    title: {
      en: "What the Pump Does",
      "es-ES": "Para qué sirve la bomba"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "The pump moves water",
          body: "Water needs to move through the pool system."
        },
        {
          index: 1,
          title: "Flow matters",
          body: "Weak flow can make cleaning and sanitizing harder."
        },
        {
          index: 2,
          title: "Listen and look",
          body: "New noise, leaks, or air bubbles can be signs of trouble."
        },
        {
          index: 3,
          title: "Stay safe",
          body: "Do not open a pump or touch wiring while it runs."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La bomba mueve el agua",
          body: "El agua tiene que pasar por el sistema de la piscina."
        },
        {
          index: 1,
          title: "El caudal importa",
          body: "Si el agua se mueve poco, limpiar y desinfectar puede ser más difícil."
        },
        {
          index: 2,
          title: "Escucha y mira",
          body: "Ruidos nuevos, fugas o burbujas de aire pueden avisar de un fallo."
        },
        {
          index: 3,
          title: "Hazlo con cuidado",
          body: "No abras la bomba ni toques cables mientras funciona."
        }
      ]
    },
    description: {
      en: "Find out what the pump does and which changes in flow, sound, or dripping you can spot from the outside.",
      "es-ES": "Descubre para qué sirve la bomba y qué cambios de caudal, ruido o goteo se pueden detectar desde fuera."
    },
    illustrations: [
      [
        {
          kind: "pump",
          en: "The pump moves water",
          "es-ES": "La bomba mueve el agua"
        },
        {
          kind: "flowLoop",
          en: "Water circulates through the system",
          "es-ES": "El agua circula por el equipo"
        }
      ],
      [
        {
          kind: "jet",
          en: "Usual return flow",
          "es-ES": "Caudal habitual"
        },
        {
          kind: "jetWeak",
          en: "Less movement than usual",
          "es-ES": "Menos movimiento de lo normal"
        }
      ],
      [
        {
          kind: "pumpNoise",
          en: "Noise",
          "es-ES": "Ruido"
        },
        {
          kind: "leak",
          en: "Drips",
          "es-ES": "Goteo"
        },
        {
          kind: "bubbles",
          en: "Air bubbles",
          "es-ES": "Burbujas"
        }
      ],
      [
        {
          kind: "pump",
          en: "Observe the closed pump",
          "es-ES": "Observa la bomba cerrada"
        },
        {
          kind: "lock",
          en: "Leave wiring and covers alone",
          "es-ES": "No toques el cableado ni las tapas"
        }
      ]
    ]
  },
  {
    id: "L08",
    chapterId: "C02",
    title: {
      en: "Meet the Filter",
      "es-ES": "Conoce el filtro"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Filters catch dirt",
          body: "Filters help clear water. They do not replace sanitizer."
        },
        {
          index: 1,
          title: "Cartridge filter",
          body: "A paper-like part traps dirt and can be cleaned or replaced."
        },
        {
          index: 2,
          title: "Sand filter",
          body: "Water moves through filter sand to trap dirt."
        },
        {
          index: 3,
          title: "DE filter",
          body: "This type uses fine powder to trap dirt. It needs special care."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El filtro atrapa suciedad",
          body: "Ayuda a aclarar el agua, pero no sustituye al desinfectante."
        },
        {
          index: 1,
          title: "Filtro de cartucho",
          body: "Una pieza parecida al papel recoge suciedad. Se limpia o se cambia."
        },
        {
          index: 2,
          title: "Filtro de arena",
          body: "El agua pasa por arena especial, que retiene la suciedad."
        },
        {
          index: 3,
          title: "Filtro de diatomeas",
          body: "Usa un polvo fino para filtrar. Necesita cuidados especiales."
        }
      ]
    },
    description: {
      en: "Meet the three common filter types and see what each uses to trap dirt.",
      "es-ES": "Conoce los tres tipos de filtro más comunes y qué usa cada uno para atrapar la suciedad."
    },
    illustrations: [
      [
        {
          kind: "filter",
          en: "The filter catches particles",
          "es-ES": "El filtro atrapa partículas"
        },
        {
          kind: "testCl",
          en: "Sanitizer handles germs",
          "es-ES": "El desinfectante controla los gérmenes"
        }
      ],
      [
        {
          kind: "cartridge",
          en: "Pleated cartridge",
          "es-ES": "Cartucho plisado"
        }
      ],
      [
        {
          kind: "sandFilter",
          en: "Sand traps particles",
          "es-ES": "La arena retiene partículas"
        }
      ],
      [
        {
          kind: "deFilter",
          en: "Filter grids with fine powder",
          "es-ES": "Rejillas con polvo fino"
        }
      ]
    ]
  },
  {
    id: "L09",
    chapterId: "C02",
    title: {
      en: "What Cleans the Water?",
      "es-ES": "¿Qué limpia el agua?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Chlorine",
          body: "This sanitizer helps kill germs in pool water."
        },
        {
          index: 1,
          title: "Saltwater",
          body: "A salt pool makes chlorine with a salt system."
        },
        {
          index: 2,
          title: "Bromine",
          body: "Some spas and pools use bromine to control germs."
        },
        {
          index: 3,
          title: "Your pool is unique",
          body: "Pool Tonic should use your pool's sanitizer type."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cloro",
          body: "Este desinfectante ayuda a matar gérmenes en el agua."
        },
        {
          index: 1,
          title: "Agua salada",
          body: "Una piscina de sal fabrica cloro con un equipo especial."
        },
        {
          index: 2,
          title: "Bromo",
          body: "Algunos spas y piscinas usan bromo para controlar los gérmenes."
        },
        {
          index: 3,
          title: "Cada piscina es distinta",
          body: "Pool Tonic debe usar el tipo de desinfectante de tu piscina."
        }
      ]
    },
    description: {
      en: "Find out what chlorine, salt systems, and bromine do so you know what your pool uses to control germs.",
      "es-ES": "Descubre qué hacen el cloro, la cloración salina y el bromo para saber cómo controla los gérmenes tu piscina."
    },
    illustrations: [
      [
        {
          kind: "testCl",
          en: "Chlorine in the water",
          "es-ES": "Cloro en el agua"
        },
        {
          kind: "shield",
          en: "Helps control germs",
          "es-ES": "Ayuda a controlar gérmenes"
        }
      ],
      [
        {
          kind: "saltCell",
          en: "Salt cell makes chlorine",
          "es-ES": "La célula salina produce cloro"
        }
      ],
      [
        {
          kind: "testBr",
          en: "Bromine reading",
          "es-ES": "Medición de bromo"
        },
        {
          kind: "spa",
          en: "Used in some pools and spas",
          "es-ES": "Se usa en algunas piscinas y spas"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Record your sanitizer type",
          "es-ES": "Anota tu tipo de desinfectante"
        },
        {
          kind: "testPair",
          en: "Use the matching test",
          "es-ES": "Usa la prueba adecuada"
        }
      ]
    ]
  },
  {
    id: "L10",
    chapterId: "C03",
    title: {
      en: "How to Test Water",
      "es-ES": "Cómo hacer una prueba"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Test on a plan",
          body: "Use your weekly care day for a full check. Recheck chlorine and pH before swimming and after storms, heavy use, or treatment."
        },
        {
          index: 1,
          title: "Use your kit",
          body: "Follow the test kit steps. Read strips at the right time."
        },
        {
          index: 2,
          title: "Take a good sample",
          body: "Follow kit directions for where and how to get pool water."
        },
        {
          index: 3,
          title: "Check odd results",
          body: "If a number looks wrong, test again before you act."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Mide con un plan",
          body: "Haz una revisión completa el día de mantenimiento. Repite cloro y pH antes del baño y tras tormentas, mucho uso o un tratamiento."
        },
        {
          index: 1,
          title: "Usa tu kit",
          body: "Sigue sus pasos. Lee las tiras en el momento indicado."
        },
        {
          index: 2,
          title: "Recoge bien el agua",
          body: "Sigue las instrucciones sobre dónde y cómo tomar la muestra."
        },
        {
          index: 3,
          title: "Repite lo raro",
          body: "Si un dato parece extraño, vuelve a medir antes de actuar."
        }
      ]
    },
    description: {
      en: "Learn when to check the water, how to follow your kit, and why to repeat a reading that seems off.",
      "es-ES": "Aprende cuándo analizar el agua, cómo seguir tu kit y por qué conviene repetir un valor que no cuadra."
    },
    illustrations: [
      [
        {
          kind: "calendar",
          en: "Weekly care day",
          "es-ES": "Día de mantenimiento"
        },
        {
          kind: "repeat",
          en: "Recheck before swimming and after changes",
          "es-ES": "Repite antes del baño y tras cambios"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Follow the kit steps",
          "es-ES": "Sigue las instrucciones del kit"
        },
        {
          kind: "clock",
          en: "Use the stated timing",
          "es-ES": "Respeta los tiempos"
        }
      ],
      [
        {
          kind: "sampleSpot",
          en: "Choose a sampling spot",
          "es-ES": "Elige dónde tomar la muestra"
        },
        {
          kind: "sample",
          en: "Follow your kit’s sample directions",
          "es-ES": "Sigue las indicaciones de tu kit"
        }
      ],
      [
        {
          kind: "review",
          en: "Spot a reading that looks off",
          "es-ES": "Detecta un valor que no cuadra"
        },
        {
          kind: "repeat",
          en: "Repeat before you act",
          "es-ES": "Repite antes de actuar"
        }
      ]
    ]
  },
  {
    id: "L11",
    chapterId: "C03",
    title: {
      en: "What Is Free Chlorine?",
      "es-ES": "¿Qué es el cloro libre?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Free chlorine",
          body: "This is the chlorine that can help kill germs."
        },
        {
          index: 1,
          title: "Too little",
          body: "Water with too little sanitizer may not be safe to swim in."
        },
        {
          index: 2,
          title: "Sun can lower it",
          body: "Sunlight and heavy pool use can use up chlorine."
        },
        {
          index: 3,
          title: "Stabilizer matters",
          body: "Pools with CYA need different minimum chlorine guidance. Check your pool type."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cloro libre",
          body: "Es el cloro que puede ayudar a matar gérmenes."
        },
        {
          index: 1,
          title: "Si hay poco",
          body: "Con poco desinfectante, bañarse puede no ser seguro."
        },
        {
          index: 2,
          title: "El sol lo reduce",
          body: "La luz del sol y muchos bañistas pueden gastar el cloro."
        },
        {
          index: 3,
          title: "El estabilizador importa",
          body: "Con ácido cianúrico cambian los niveles mínimos de cloro recomendados. Revisa tu piscina."
        }
      ]
    },
    description: {
      en: "Learn what free chlorine is, what makes it fall, and why stabilizer matters when you read the result.",
      "es-ES": "Aprende qué es el cloro libre, por qué puede bajar y qué papel tiene el estabilizante al interpretar el valor."
    },
    illustrations: [
      [
        {
          kind: "testCl",
          en: "Free chlorine in the sample",
          "es-ES": "Cloro libre en la muestra"
        },
        {
          kind: "shield",
          en: "Available to sanitize",
          "es-ES": "Disponible para desinfectar"
        }
      ],
      [
        {
          kind: "testLow",
          en: "Low free chlorine reading",
          "es-ES": "Cloro libre bajo"
        },
        {
          kind: "lock",
          en: "Wait before swimming",
          "es-ES": "Espera antes del baño"
        }
      ],
      [
        {
          kind: "sun",
          en: "Sunlight",
          "es-ES": "Luz solar"
        },
        {
          kind: "swimmers",
          en: "Heavy pool use",
          "es-ES": "Mucho uso"
        },
        {
          kind: "testLow",
          en: "Chlorine can fall",
          "es-ES": "El cloro puede bajar"
        }
      ],
      [
        {
          kind: "testCya",
          en: "Check for stabilizer",
          "es-ES": "Comprueba el estabilizante"
        },
        {
          kind: "testCl",
          en: "Use the matching chlorine reference",
          "es-ES": "Usa la referencia de cloro adecuada"
        }
      ]
    ]
  },
  {
    id: "L12",
    chapterId: "C03",
    title: {
      en: "What Is pH?",
      "es-ES": "¿Qué es el pH?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "pH tells a story",
          body: "It shows how acidic or basic the pool water is."
        },
        {
          index: 1,
          title: "High pH",
          body: "This can make chlorine work less well."
        },
        {
          index: 2,
          title: "Low pH",
          body: "Water that is too acidic can hurt pool parts."
        },
        {
          index: 3,
          title: "Test first",
          body: "Do not add a pH product until you have a good reading."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El pH da pistas",
          body: "Indica si el agua es ácida o básica."
        },
        {
          index: 1,
          title: "pH alto",
          body: "Puede hacer que el cloro funcione peor."
        },
        {
          index: 2,
          title: "pH bajo",
          body: "Un agua demasiado ácida puede dañar piezas de la piscina."
        },
        {
          index: 3,
          title: "Primero mide",
          body: "No añadas productos para el pH sin tener una lectura fiable."
        }
      ]
    },
    description: {
      en: "Learn what a high or low pH reading tells you and why to measure it before making an adjustment.",
      "es-ES": "Aprende qué indica un pH alto o bajo y por qué debes medirlo antes de ajustarlo."
    },
    illustrations: [
      [
        {
          kind: "phScale",
          en: "Acidic to basic",
          "es-ES": "De ácido a básico"
        }
      ],
      [
        {
          kind: "phHigh",
          en: "High pH",
          "es-ES": "pH alto"
        },
        {
          kind: "shield",
          en: "Chlorine may work less well",
          "es-ES": "El cloro puede perder eficacia"
        }
      ],
      [
        {
          kind: "phLow",
          en: "Low pH",
          "es-ES": "pH bajo"
        },
        {
          kind: "pipe",
          en: "Pool parts can be affected",
          "es-ES": "Puede afectar a las piezas"
        }
      ],
      [
        {
          kind: "testPh",
          en: "Measure pH first",
          "es-ES": "Mide primero el pH"
        },
        {
          kind: "bottle",
          en: "Use the reading to guide your choice",
          "es-ES": "Usa el resultado para decidir"
        }
      ]
    ]
  },
  {
    id: "L13",
    chapterId: "C03",
    title: {
      en: "Meet the Other Numbers",
      "es-ES": "Otros valores del agua"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Alkalinity",
          body: "This helps keep pH from changing too fast."
        },
        {
          index: 1,
          title: "Calcium",
          body: "This can affect scale and some pool surfaces."
        },
        {
          index: 2,
          title: "CYA",
          body: "This helps protect chlorine from sunlight in outdoor pools."
        },
        {
          index: 3,
          title: "Salt",
          body: "Saltwater pools need the right salt level for their system."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Alcalinidad",
          body: "Ayuda a que el pH no cambie demasiado rápido."
        },
        {
          index: 1,
          title: "Calcio",
          body: "Puede causar cal y afectar algunas superficies."
        },
        {
          index: 2,
          title: "Ácido cianúrico",
          body: "Ayuda a proteger el cloro del sol en piscinas exteriores."
        },
        {
          index: 3,
          title: "Sal",
          body: "Las piscinas saladas necesitan el nivel adecuado para su equipo."
        }
      ]
    },
    description: {
      en: "Get to know alkalinity, calcium hardness, stabilizer, and salt, four readings that can help explain what’s happening in your pool.",
      "es-ES": "Conoce la alcalinidad, la dureza cálcica, el estabilizante y la sal, cuatro valores que ayudan a entender qué pasa en tu piscina."
    },
    illustrations: [
      [
        {
          kind: "testTa",
          en: "Measure alkalinity",
          "es-ES": "Mide la alcalinidad"
        },
        {
          kind: "phScale",
          en: "Helps steady pH",
          "es-ES": "Ayuda a estabilizar el pH"
        }
      ],
      [
        {
          kind: "testCh",
          en: "Measure calcium hardness",
          "es-ES": "Mide la dureza cálcica"
        },
        {
          kind: "scale",
          en: "Watch for scale on surfaces",
          "es-ES": "Fíjate en la cal del revestimiento"
        }
      ],
      [
        {
          kind: "sun",
          en: "Outdoor sunlight",
          "es-ES": "Luz solar en el exterior"
        },
        {
          kind: "testCya",
          en: "Stabilizer protects chlorine",
          "es-ES": "El estabilizante protege el cloro"
        }
      ],
      [
        {
          kind: "saltCrystal",
          en: "Measure salt",
          "es-ES": "Mide la sal"
        },
        {
          kind: "saltCell",
          en: "Match the generator range",
          "es-ES": "Usa el rango del clorador"
        }
      ]
    ]
  },
  {
    id: "L14",
    chapterId: "C03",
    title: {
      en: "Read Your First Results",
      "es-ES": "Lee tus primeros resultados"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Enter your numbers",
          body: "Put each test result in the right Pool Tonic field."
        },
        {
          index: 1,
          title: "Check units",
          body: "A number only helps when the unit is right."
        },
        {
          index: 2,
          title: "No guessing",
          body: "If you did not test something, mark it as not tested."
        },
        {
          index: 3,
          title: "See what comes next",
          body: "Read the app's next step and Swim Status before acting."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Escribe los valores",
          body: "Pon cada resultado en la casilla correcta de Pool Tonic."
        },
        {
          index: 1,
          title: "Revisa las unidades",
          body: "Un número solo sirve si la unidad es correcta."
        },
        {
          index: 2,
          title: "No adivines",
          body: "Si no has medido algo, marca que no lo has medido."
        },
        {
          index: 3,
          title: "Mira el siguiente paso",
          body: "Lee el consejo y el estado de baño de la app antes de actuar."
        }
      ]
    },
    description: {
      en: "Put your readings into Pool Tonic with the right units and see how the app uses what you actually measured.",
      "es-ES": "Introduce los resultados en Pool Tonic con las unidades correctas y mira cómo usa la aplicación los valores que has medido."
    },
    illustrations: [
      [
        {
          kind: "testPair",
          en: "Use your actual results",
          "es-ES": "Usa tus resultados reales"
        },
        {
          kind: "phone",
          en: "Enter numbers in Pool Tonic",
          "es-ES": "Introduce los valores en Pool Tonic"
        }
      ],
      [
        {
          kind: "testCl",
          en: "Chlorine is usually in ppm",
          "es-ES": "El cloro suele medirse en ppm"
        },
        {
          kind: "testPh",
          en: "pH has its own scale",
          "es-ES": "El pH tiene su propia escala"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Leave untested readings blank",
          "es-ES": "Deja en blanco lo que no has medido"
        }
      ],
      [
        {
          kind: "phone",
          en: "Read the next check",
          "es-ES": "Lee el siguiente paso"
        },
        {
          kind: "shield",
          en: "Review your swim status",
          "es-ES": "Consulta el estado del baño"
        }
      ]
    ]
  },
  {
    id: "L15",
    chapterId: "C04",
    title: {
      en: "Skim the Surface",
      "es-ES": "Recoge lo que flota"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Spot floating dirt",
          body: "Leaves and bugs may sit on top of the water."
        },
        {
          index: 1,
          title: "Use a leaf net",
          body: "Scoop out what you can reach safely from the deck."
        },
        {
          index: 2,
          title: "Check after wind",
          body: "Wind and rain can bring more dirt into the pool."
        },
        {
          index: 3,
          title: "Why it helps",
          body: "Less debris means less work for the filter."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Busca la suciedad",
          body: "Las hojas y los insectos pueden flotar en el agua."
        },
        {
          index: 1,
          title: "Usa una red",
          body: "Retira lo que alcances sin salir del borde seguro."
        },
        {
          index: 2,
          title: "Mira tras el viento",
          body: "El viento y la lluvia pueden traer más suciedad."
        },
        {
          index: 3,
          title: "Por qué ayuda",
          body: "Menos hojas significa menos trabajo para el filtro."
        }
      ]
    },
    description: {
      en: "Use a leaf net to remove floating debris before it sinks or reaches the filter.",
      "es-ES": "Usa un recogehojas para retirar la suciedad antes de que se hunda o llegue al filtro."
    },
    illustrations: [
      [
        {
          kind: "leaves",
          en: "Leaves and insects float first",
          "es-ES": "Las hojas y los insectos flotan al principio"
        }
      ],
      [
        {
          kind: "net",
          en: "Sweep the surface from the deck",
          "es-ES": "Pasa el recogehojas desde el borde"
        }
      ],
      [
        {
          kind: "wind",
          en: "Wind brings debris",
          "es-ES": "El viento trae suciedad"
        },
        {
          kind: "leaves",
          en: "Check what landed in the pool",
          "es-ES": "Mira qué ha caído en la piscina"
        }
      ],
      [
        {
          kind: "net",
          en: "Lift out loose debris",
          "es-ES": "Retira la suciedad suelta"
        },
        {
          kind: "filter",
          en: "Leave less for the filter",
          "es-ES": "Deja menos trabajo al filtro"
        }
      ]
    ]
  },
  {
    id: "L16",
    chapterId: "C04",
    title: {
      en: "Brush the Pool",
      "es-ES": "Cepilla la piscina"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Brush the walls",
          body: "Dirt and growth can stick where water does not move well."
        },
        {
          index: 1,
          title: "Use the right brush",
          body: "The brush must be safe for your pool's surface."
        },
        {
          index: 2,
          title: "Focus on corners",
          body: "Steps, edges, and corners may need more care."
        },
        {
          index: 3,
          title: "Watch for color",
          body: "Green or dark marks that return may need a closer look."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cepilla las paredes",
          body: "La suciedad se pega donde el agua se mueve menos."
        },
        {
          index: 1,
          title: "Usa un cepillo adecuado",
          body: "El cepillo no debe dañar la superficie de tu piscina."
        },
        {
          index: 2,
          title: "Mira las esquinas",
          body: "Escalones, bordes y rincones necesitan más cuidado."
        },
        {
          index: 3,
          title: "Fíjate en el color",
          body: "Si vuelven las marcas verdes u oscuras, hay que revisar la causa."
        }
      ]
    },
    description: {
      en: "Choose a brush for your pool surface and find the steps, corners, and edges where dirt tends to collect.",
      "es-ES": "Elige el cepillo adecuado para el revestimiento y localiza los escalones, rincones y bordes donde suele acumularse suciedad."
    },
    illustrations: [
      [
        {
          kind: "brush",
          en: "Brush buildup from the walls",
          "es-ES": "Cepilla la suciedad de las paredes"
        }
      ],
      [
        {
          kind: "surface",
          en: "Identify your pool finish",
          "es-ES": "Identifica el revestimiento"
        },
        {
          kind: "brush",
          en: "Use a brush made for it",
          "es-ES": "Usa un cepillo adecuado"
        }
      ],
      [
        {
          kind: "steps",
          en: "Brush steps and corners",
          "es-ES": "Cepilla escalones y rincones"
        },
        {
          kind: "brush",
          en: "Work along the edges",
          "es-ES": "Repasa los bordes"
        }
      ],
      [
        {
          kind: "stains",
          en: "Watch marks that come back",
          "es-ES": "Vigila las marcas que vuelven"
        },
        {
          kind: "repeat",
          en: "Check the same spot again",
          "es-ES": "Revisa de nuevo el mismo punto"
        }
      ]
    ]
  },
  {
    id: "L17",
    chapterId: "C04",
    title: {
      en: "Vacuum or Use a Cleaner",
      "es-ES": "Aspira o usa un limpiafondos"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Dirt can sink",
          body: "Some leaves and dust settle on the floor."
        },
        {
          index: 1,
          title: "Pick a tool",
          body: "A vacuum or pool robot can lift dirt from the floor."
        },
        {
          index: 2,
          title: "Follow its guide",
          body: "Use the cleaner only as its maker says."
        },
        {
          index: 3,
          title: "Avoid hazards",
          body: "Do not enter unsafe water or handle live pool gear to clean it."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La suciedad cae",
          body: "Algunas hojas y polvo terminan en el fondo."
        },
        {
          index: 1,
          title: "Elige una herramienta",
          body: "Un aspirador o robot de piscina puede quitar esa suciedad."
        },
        {
          index: 2,
          title: "Sigue su manual",
          body: "Usa el limpiafondos como indica el fabricante."
        },
        {
          index: 3,
          title: "Evita riesgos",
          body: "No entres en agua insegura ni toques equipos conectados para limpiar."
        }
      ]
    },
    description: {
      en: "Choose a vacuum or pool cleaner for debris that has sunk to the floor and learn where to find its operating instructions.",
      "es-ES": "Elige un limpiafondos manual o automático para retirar la suciedad del fondo y localiza sus instrucciones de uso."
    },
    illustrations: [
      [
        {
          kind: "floorDirt",
          en: "Dirt settles on the bottom",
          "es-ES": "La suciedad se deposita en el fondo"
        }
      ],
      [
        {
          kind: "vacuum",
          en: "Manual pool vacuum",
          "es-ES": "Limpiafondos manual"
        },
        {
          kind: "robot",
          en: "Automatic cleaner",
          "es-ES": "Limpiafondos automático"
        }
      ],
      [
        {
          kind: "robot",
          en: "Identify your cleaner",
          "es-ES": "Identifica tu limpiafondos"
        },
        {
          kind: "book",
          en: "Read its operating guide",
          "es-ES": "Lee el manual de uso"
        }
      ],
      [
        {
          kind: "lock",
          en: "Stay out of unsafe water",
          "es-ES": "Mantente fuera si el agua no es apta"
        },
        {
          kind: "robot",
          en: "Follow the cleaner manual",
          "es-ES": "Sigue el manual del limpiafondos"
        }
      ]
    ]
  },
  {
    id: "L18",
    chapterId: "C04",
    title: {
      en: "Check Baskets and Flow",
      "es-ES": "Revisa cestas y caudal"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Skimmer basket",
          body: "This catches leaves before they move through the pipes."
        },
        {
          index: 1,
          title: "Empty it safely",
          body: "Follow your system's steps and stop if you are unsure."
        },
        {
          index: 2,
          title: "Watch return flow",
          body: "A weak return jet can mean the system needs a check."
        },
        {
          index: 3,
          title: "Pump lid is different",
          body: "Never open a pump or filter that may be under pressure."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cesta del skimmer",
          body: "Recoge hojas antes de que pasen a las tuberías."
        },
        {
          index: 1,
          title: "Vacíala con cuidado",
          body: "Sigue los pasos de tu equipo y para si tienes dudas."
        },
        {
          index: 2,
          title: "Observa el retorno",
          body: "Si sale poca agua, el sistema puede necesitar revisión."
        },
        {
          index: 3,
          title: "La tapa de la bomba es otra cosa",
          body: "No abras una bomba o un filtro que pueda tener presión."
        }
      ]
    },
    description: {
      en: "Learn what the skimmer basket catches and how to spot poor flow without opening equipment under pressure.",
      "es-ES": "Descubre qué recoge el cesto del skimmer y cómo detectar poco caudal sin abrir equipos a presión."
    },
    illustrations: [
      [
        {
          kind: "skimmer",
          en: "Find the skimmer opening",
          "es-ES": "Localiza la abertura del skimmer"
        },
        {
          kind: "basket",
          en: "The basket catches leaves",
          "es-ES": "El cesto recoge las hojas"
        }
      ],
      [
        {
          kind: "book",
          en: "Follow your equipment’s steps",
          "es-ES": "Sigue las instrucciones del equipo"
        },
        {
          kind: "basket",
          en: "Clear the skimmer basket",
          "es-ES": "Vacía el cesto del skimmer"
        }
      ],
      [
        {
          kind: "jet",
          en: "Compare the return flow",
          "es-ES": "Compara el caudal"
        },
        {
          kind: "jetWeak",
          en: "Notice weak jets",
          "es-ES": "Fíjate si sale con poca fuerza"
        }
      ],
      [
        {
          kind: "pump",
          en: "Pump lid",
          "es-ES": "Tapa de la bomba"
        },
        {
          kind: "lock",
          en: "Leave pressurized lids closed",
          "es-ES": "Mantén cerradas las tapas a presión"
        }
      ]
    ]
  },
  {
    id: "L19",
    chapterId: "C04",
    title: {
      en: "Your Easy Weekly Plan",
      "es-ES": "Tu plan semanal fácil"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Look",
          body: "Check water color, level, and any new leaks."
        },
        {
          index: 1,
          title: "Test and log",
          body: "Record free and total chlorine and pH. Check alkalinity, calcium, stabilizer, and salt when due for your pool."
        },
        {
          index: 2,
          title: "Clean",
          body: "Skim, brush, and clean the pool as needed."
        },
        {
          index: 3,
          title: "Stay on track",
          body: "Set a reminder in Pool Tonic for your care day."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Mira",
          body: "Revisa el color, el nivel del agua y si hay fugas nuevas."
        },
        {
          index: 1,
          title: "Mide y anota",
          body: "Apunta el cloro libre, el total y el pH. Comprueba alcalinidad, calcio, estabilizante y sal cuando toque en tu piscina."
        },
        {
          index: 2,
          title: "Limpia",
          body: "Retira hojas, cepilla y limpia cuando sea necesario."
        },
        {
          index: 3,
          title: "Crea el hábito",
          body: "Pon un recordatorio en Pool Tonic para el día de cuidado."
        }
      ]
    },
    description: {
      en: "Put looking, testing, cleaning, and setting a reminder into a weekly routine you can repeat.",
      "es-ES": "Combina observar, analizar, limpiar y poner un recordatorio en una rutina semanal fácil de repetir."
    },
    illustrations: [
      [
        {
          kind: "clear",
          en: "Check color and clarity",
          "es-ES": "Comprueba el color y la claridad"
        },
        {
          kind: "skimmer",
          en: "Look at the water level",
          "es-ES": "Mira el nivel"
        },
        {
          kind: "leak",
          en: "Check for new leaks",
          "es-ES": "Busca fugas nuevas"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Measure chlorine and pH",
          "es-ES": "Mide cloro y pH"
        },
        {
          kind: "clipboard",
          en: "Log the readings that are due",
          "es-ES": "Anota los valores que toque medir"
        }
      ],
      [
        {
          kind: "net",
          en: "Skim",
          "es-ES": "Retira hojas"
        },
        {
          kind: "brush",
          en: "Brush",
          "es-ES": "Cepilla"
        },
        {
          kind: "vacuum",
          en: "Vacuum as needed",
          "es-ES": "Aspira si hace falta"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Pick a care day",
          "es-ES": "Elige un día de mantenimiento"
        },
        {
          kind: "bell",
          en: "Set a weekly reminder",
          "es-ES": "Pon un recordatorio semanal"
        }
      ]
    ]
  },
  {
    id: "L20",
    chapterId: "C05",
    title: {
      en: "Cloudy or Milky Water?",
      "es-ES": "¿Agua turbia o blanca?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Cloudy water",
          body: "The pool looks hazy. You may not see the floor well."
        },
        {
          index: 1,
          title: "Milky water",
          body: "Fine white clouds may come from air or tiny bits in water."
        },
        {
          index: 2,
          title: "Many causes",
          body: "Poor flow, dirt, and water balance can look alike."
        },
        {
          index: 3,
          title: "Do not guess",
          body: "Test water and check flow before using a treatment."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Agua turbia",
          body: "El agua se ve borrosa y quizá no puedas ver bien el fondo."
        },
        {
          index: 1,
          title: "Agua blanquecina",
          body: "Las nubes blancas pueden ser aire o partículas muy pequeñas."
        },
        {
          index: 2,
          title: "Hay varias causas",
          body: "Poco caudal, suciedad o agua mal ajustada pueden parecer lo mismo."
        },
        {
          index: 3,
          title: "No adivines",
          body: "Mide el agua y revisa el caudal antes de tratarla."
        }
      ]
    },
    description: {
      en: "Notice how hazy or milky water looks and use what you see to decide what to test next.",
      "es-ES": "Fíjate en cómo se ve el agua turbia o lechosa y usa esa pista para decidir qué analizar después."
    },
    illustrations: [
      [
        {
          kind: "clear",
          en: "Clear water with visible tile",
          "es-ES": "Agua clara con azulejos visibles"
        },
        {
          kind: "haze",
          en: "Haze makes details harder to see",
          "es-ES": "La turbidez dificulta ver los detalles"
        }
      ],
      [
        {
          kind: "milky",
          en: "Whitish or milky water",
          "es-ES": "Agua blanquecina o lechosa"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Water chemistry",
          "es-ES": "Valores del agua"
        },
        {
          kind: "filter",
          en: "Filtration",
          "es-ES": "Filtración"
        },
        {
          kind: "bubbles",
          en: "Air or suspended particles",
          "es-ES": "Aire o partículas en suspensión"
        }
      ],
      [
        {
          kind: "haze",
          en: "Notice what changed",
          "es-ES": "Fíjate en qué ha cambiado"
        },
        {
          kind: "testPair",
          en: "Test before treating",
          "es-ES": "Analiza antes de tratar"
        }
      ]
    ]
  },
  {
    id: "L21",
    chapterId: "C05",
    title: {
      en: "Why Does Water Turn Green?",
      "es-ES": "¿Por qué se pone verde el agua?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Green is a clue",
          body: "Algae can make pool water turn green."
        },
        {
          index: 1,
          title: "Not always algae",
          body: "Metals or lighting can also change the color."
        },
        {
          index: 2,
          title: "Look for clues",
          body: "Slippery spots, cloudy water, and test numbers can help."
        },
        {
          index: 3,
          title: "Stay out",
          body: "If the water is hard to see through, do not swim."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El verde es una pista",
          body: "Las algas pueden volver verde el agua de la piscina."
        },
        {
          index: 1,
          title: "No siempre son algas",
          body: "Los metales o la luz también pueden cambiar el color."
        },
        {
          index: 2,
          title: "Busca pistas",
          body: "Zonas resbaladizas, agua turbia y resultados de pruebas pueden ayudar."
        },
        {
          index: 3,
          title: "No te bañes",
          body: "Si cuesta ver a través del agua, no entres."
        }
      ]
    },
    description: {
      en: "Check whether green water is clear or murky and look for other clues before treating for algae.",
      "es-ES": "Comprueba si el agua verde es transparente o turbia y busca más pistas antes de tratarla por algas."
    },
    illustrations: [
      [
        {
          kind: "green",
          en: "Green tint",
          "es-ES": "Tono verde"
        },
        {
          kind: "testPair",
          en: "Check the water",
          "es-ES": "Analiza el agua"
        }
      ],
      [
        {
          kind: "green",
          en: "Clear green may point to metals",
          "es-ES": "El verde transparente puede indicar metales"
        },
        {
          kind: "greenHaze",
          en: "Murky green may point to algae",
          "es-ES": "El verde turbio puede indicar algas"
        }
      ],
      [
        {
          kind: "stains",
          en: "Look for buildup or spots",
          "es-ES": "Busca suciedad o manchas"
        },
        {
          kind: "testCl",
          en: "Check free chlorine",
          "es-ES": "Mide el cloro libre"
        }
      ],
      [
        {
          kind: "milky",
          en: "Check deep-end visibility from the deck",
          "es-ES": "Comprueba si se ve el fondo desde el borde"
        },
        {
          kind: "lock",
          en: "Stay out if the bottom is obscured",
          "es-ES": "No te bañes si no ves el fondo"
        }
      ]
    ]
  },
  {
    id: "L22",
    chapterId: "C05",
    title: {
      en: "Is That a Stain or Algae?",
      "es-ES": "¿Mancha o alga?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Green spots",
          body: "Some green spots are living growth."
        },
        {
          index: 1,
          title: "Brown spots",
          body: "Dirt, metal, or organic stains may look brown."
        },
        {
          index: 2,
          title: "Brush test",
          body: "What moves or returns after brushing can offer clues."
        },
        {
          index: 3,
          title: "Ask more questions",
          body: "One photo or one color is not enough to pick a chemical."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Manchas verdes",
          body: "Algunas marcas verdes son seres vivos que crecen."
        },
        {
          index: 1,
          title: "Manchas marrones",
          body: "La tierra, los metales o restos naturales pueden dejar manchas marrones."
        },
        {
          index: 2,
          title: "Prueba con el cepillo",
          body: "Lo que se mueve o vuelve después de cepillar da pistas."
        },
        {
          index: 3,
          title: "Haz más preguntas",
          body: "Una foto o un color no bastan para elegir un producto."
        }
      ]
    },
    description: {
      en: "Use a spot’s color, location, and response to gentle brushing to guide your next check.",
      "es-ES": "Fíjate en el color, el lugar y la reacción de una marca al cepillarla con suavidad para decidir qué comprobar."
    },
    illustrations: [
      [
        {
          kind: "greenSpot",
          en: "Green marks",
          "es-ES": "Manchas verdes"
        },
        {
          kind: "brush",
          en: "See how they respond to brushing",
          "es-ES": "Mira qué pasa al cepillar"
        }
      ],
      [
        {
          kind: "brownSpot",
          en: "Brown marks",
          "es-ES": "Manchas marrones"
        },
        {
          kind: "leaves",
          en: "Check for nearby leaves",
          "es-ES": "Busca hojas cerca"
        }
      ],
      [
        {
          kind: "brush",
          en: "Gently brush a small area",
          "es-ES": "Cepilla suavemente una zona pequeña"
        },
        {
          kind: "stains",
          en: "Compare before and after",
          "es-ES": "Compara antes y después"
        }
      ],
      [
        {
          kind: "camera",
          en: "Take a clear photo",
          "es-ES": "Haz una foto clara"
        },
        {
          kind: "clipboard",
          en: "Note location and recent changes",
          "es-ES": "Anota el lugar y los cambios recientes"
        }
      ]
    ]
  },
  {
    id: "L23",
    chapterId: "C05",
    title: {
      en: "Use Solve the Problem",
      "es-ES": "Usa Resolver el problema"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Pick what you see",
          body: "Tell Pool Tonic if water is cloudy, green, or has marks."
        },
        {
          index: 1,
          title: "Answer quick questions",
          body: "Small clues help rule out the wrong cause."
        },
        {
          index: 2,
          title: "Add fresh tests",
          body: "Good readings help the app choose a safer next step."
        },
        {
          index: 3,
          title: "Check again",
          body: "Follow the app's recheck steps before you swim again."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Elige lo que ves",
          body: "Di a Pool Tonic si hay agua turbia, verde o con manchas."
        },
        {
          index: 1,
          title: "Contesta preguntas breves",
          body: "Las pistas ayudan a descartar causas que no encajan."
        },
        {
          index: 2,
          title: "Añade pruebas recientes",
          body: "Buenos resultados ayudan a elegir el siguiente paso más seguro."
        },
        {
          index: 3,
          title: "Vuelve a comprobar",
          body: "Sigue las revisiones de la app antes de bañarte otra vez."
        }
      ]
    },
    description: {
      en: "Start a diagnosis with what you see, answer the follow-up questions, and confirm the result with fresh readings.",
      "es-ES": "Empieza el diagnóstico con lo que ves, responde a las preguntas y confirma el resultado con mediciones recientes."
    },
    illustrations: [
      [
        {
          kind: "haze",
          en: "Start with what you see",
          "es-ES": "Empieza por lo que ves"
        },
        {
          kind: "phone",
          en: "Choose the matching symptom",
          "es-ES": "Elige el síntoma que encaje"
        }
      ],
      [
        {
          kind: "phone",
          en: "Answer what you can observe",
          "es-ES": "Responde lo que puedas observar"
        },
        {
          kind: "clipboard",
          en: "Record when it changed",
          "es-ES": "Anota cuándo cambió"
        }
      ],
      [
        {
          kind: "sample",
          en: "Take a fresh sample",
          "es-ES": "Toma una muestra nueva"
        },
        {
          kind: "testPair",
          en: "Enter the fresh readings",
          "es-ES": "Introduce las mediciones recientes"
        }
      ],
      [
        {
          kind: "repeat",
          en: "Recheck after corrective steps",
          "es-ES": "Verifica tras las correcciones"
        },
        {
          kind: "phone",
          en: "Review the new result",
          "es-ES": "Consulta el nuevo resultado"
        }
      ]
    ]
  },
  {
    id: "L24",
    chapterId: "C06",
    title: {
      en: "Types of Chlorine",
      "es-ES": "Tipos de cloro"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Not all chlorine is the same",
          body: "Pool products can have different forms and strengths."
        },
        {
          index: 1,
          title: "Read active ingredients",
          body: "The front name is not the whole story."
        },
        {
          index: 2,
          title: "Some add CYA",
          body: "Certain chlorine tablets and powders also add stabilizer."
        },
        {
          index: 3,
          title: "Choose with care",
          body: "Use only products suited to your pool and its readings."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "No todos son iguales",
          body: "Los productos con cloro pueden tener formas y potencias distintas."
        },
        {
          index: 1,
          title: "Lee los ingredientes activos",
          body: "El nombre del envase no lo cuenta todo."
        },
        {
          index: 2,
          title: "Algunos añaden estabilizador",
          body: "Ciertas pastillas y polvos de cloro también añaden ácido cianúrico."
        },
        {
          index: 3,
          title: "Elige con cuidado",
          body: "Usa productos adecuados para tu piscina y los valores del agua."
        }
      ]
    },
    description: {
      en: "Read what’s in a chlorine product and learn why some types raise stabilizer as well as chlorine.",
      "es-ES": "Lee qué contiene un producto de cloro y aprende por qué algunos tipos también suben el estabilizante."
    },
    illustrations: [
      [
        {
          kind: "bottle",
          en: "Liquid chlorine",
          "es-ES": "Cloro líquido"
        },
        {
          kind: "tablet",
          en: "Chlorine tablet",
          "es-ES": "Pastilla de cloro"
        },
        {
          kind: "granules",
          en: "Chlorine granules",
          "es-ES": "Cloro granulado"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Find the active ingredient",
          "es-ES": "Busca el ingrediente activo"
        },
        {
          kind: "bottle",
          en: "Check the label details",
          "es-ES": "Comprueba la etiqueta"
        }
      ],
      [
        {
          kind: "tablet",
          en: "Some products add stabilizer",
          "es-ES": "Algunos productos añaden estabilizante"
        },
        {
          kind: "testCya",
          en: "Watch the CYA reading",
          "es-ES": "Vigila el valor del CYA"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Start with water readings",
          "es-ES": "Empieza por los resultados del análisis"
        },
        {
          kind: "book",
          en: "Check product suitability",
          "es-ES": "Comprueba si el producto es adecuado"
        }
      ]
    ]
  },
  {
    id: "L25",
    chapterId: "C06",
    title: {
      en: "Free and Combined Chlorine",
      "es-ES": "Cloro libre y combinado"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Free chlorine",
          body: "This is the part available to sanitize the water."
        },
        {
          index: 1,
          title: "Combined chlorine",
          body: "This forms when chlorine reacts with some waste."
        },
        {
          index: 2,
          title: "Calculate combined chlorine",
          body: "Subtract free chlorine from total chlorine. If total is lower than free, repeat both tests on a fresh sample."
        },
        {
          index: 3,
          title: "Smell is not a test",
          body: "A strong odor does not prove that chlorine is too high."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cloro libre",
          body: "Es la parte que aún puede desinfectar el agua."
        },
        {
          index: 1,
          title: "Cloro combinado",
          body: "Se forma cuando el cloro reacciona con algunos restos."
        },
        {
          index: 2,
          title: "Calcula el cloro combinado",
          body: "Resta el cloro libre del total. Si el total es menor que el libre, repite las dos pruebas con agua recién cogida."
        },
        {
          index: 3,
          title: "El olor no es una prueba",
          body: "Un olor fuerte no demuestra que haya demasiado cloro."
        }
      ]
    },
    description: {
      en: "Tell free chlorine from total chlorine and use the difference to work out combined chlorine.",
      "es-ES": "Distingue el cloro libre del total y usa la diferencia para calcular el cloro combinado."
    },
    illustrations: [
      [
        {
          kind: "testCl",
          en: "Free chlorine",
          "es-ES": "Cloro libre"
        },
        {
          kind: "shield",
          en: "Available to sanitize",
          "es-ES": "Disponible para desinfectar"
        }
      ],
      [
        {
          kind: "testCc",
          en: "Combined chlorine",
          "es-ES": "Cloro combinado"
        },
        {
          kind: "swimmers",
          en: "Can form after contact with swimmer waste",
          "es-ES": "Puede formarse al reaccionar con residuos de bañistas"
        }
      ],
      [
        {
          kind: "testTc",
          en: "Total chlorine",
          "es-ES": "Cloro total"
        },
        {
          kind: "testCl",
          en: "Subtract free chlorine",
          "es-ES": "Resta el cloro libre"
        },
        {
          kind: "testCc",
          en: "Equals combined chlorine",
          "es-ES": "Obtienes el cloro combinado"
        }
      ],
      [
        {
          kind: "odor",
          en: "Strong smell",
          "es-ES": "Olor fuerte"
        },
        {
          kind: "testPair",
          en: "Measure chlorine to check",
          "es-ES": "Mide el cloro para comprobarlo"
        }
      ]
    ]
  },
  {
    id: "L26",
    chapterId: "C06",
    title: {
      en: "How Stabilizer Works",
      "es-ES": "Cómo funciona el estabilizador"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "CYA protects chlorine",
          body: "Sunlight can burn through chlorine in outdoor pools."
        },
        {
          index: 1,
          title: "Too much can hurt",
          body: "High CYA can make chlorine less useful at a given level."
        },
        {
          index: 2,
          title: "Not all pools need it",
          body: "Indoor pools and hot tubs can have different needs."
        },
        {
          index: 3,
          title: "Test before adding",
          body: "CYA does not go away as fast as chlorine."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El estabilizador protege",
          body: "El sol puede gastar el cloro rápido en piscinas exteriores."
        },
        {
          index: 1,
          title: "Demasiado no ayuda",
          body: "Mucho ácido cianúrico puede reducir la eficacia del cloro."
        },
        {
          index: 2,
          title: "No todas lo necesitan",
          body: "Las piscinas interiores y los spas pueden necesitar otra forma de cuidado."
        },
        {
          index: 3,
          title: "Mide antes de añadir",
          body: "El estabilizador no desaparece tan rápido como el cloro."
        }
      ]
    },
    description: {
      en: "Learn how stabilizer helps chlorine last in sunlight and why too much can cause problems.",
      "es-ES": "Aprende cómo el estabilizante ayuda a que el cloro dure al sol y por qué un exceso puede causar problemas."
    },
    illustrations: [
      [
        {
          kind: "sun",
          en: "Sunlight breaks down chlorine",
          "es-ES": "La luz solar degrada el cloro"
        },
        {
          kind: "testCya",
          en: "Stabilizer helps protect it",
          "es-ES": "El estabilizante ayuda a protegerlo"
        }
      ],
      [
        {
          kind: "testCya",
          en: "High stabilizer reading",
          "es-ES": "Estabilizante alto"
        },
        {
          kind: "testCl",
          en: "Read chlorine and stabilizer together",
          "es-ES": "Interpreta el cloro junto al estabilizante"
        }
      ],
      [
        {
          kind: "clear",
          en: "Outdoor pool",
          "es-ES": "Piscina al aire libre"
        },
        {
          kind: "spa",
          en: "Hot tubs need different care",
          "es-ES": "Los jacuzzis requieren otro mantenimiento"
        }
      ],
      [
        {
          kind: "testCya",
          en: "Test the existing level",
          "es-ES": "Mide el nivel actual"
        },
        {
          kind: "book",
          en: "Check your pool’s guidance",
          "es-ES": "Consulta las indicaciones para tu piscina"
        }
      ]
    ]
  },
  {
    id: "L27",
    chapterId: "C06",
    title: {
      en: "Alkalinity and pH",
      "es-ES": "Alcalinidad y pH"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Alkalinity steadies pH",
          body: "It helps stop fast pH swings."
        },
        {
          index: 1,
          title: "They work together",
          body: "Changing alkalinity may also change pH."
        },
        {
          index: 2,
          title: "Aeration can change pH",
          body: "Jets and water features can help push pH up."
        },
        {
          index: 3,
          title: "One step at a time",
          body: "Test again after changes instead of adding many products."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La alcalinidad frena cambios",
          body: "Ayuda a que el pH no suba ni baje tan rápido."
        },
        {
          index: 1,
          title: "Van de la mano",
          body: "Cambiar la alcalinidad también puede cambiar el pH."
        },
        {
          index: 2,
          title: "El aire puede subir el pH",
          body: "Los chorros y las fuentes pueden elevar el pH."
        },
        {
          index: 3,
          title: "Paso a paso",
          body: "Vuelve a medir después de un cambio. No añadas muchos productos a la vez."
        }
      ]
    },
    description: {
      en: "See how alkalinity helps steady pH and why checking both can explain why pH keeps moving.",
      "es-ES": "Descubre cómo la alcalinidad ayuda a estabilizar el pH y por qué conviene mirar ambos valores si el pH cambia a menudo."
    },
    illustrations: [
      [
        {
          kind: "testTa",
          en: "Alkalinity helps buffer changes",
          "es-ES": "La alcalinidad amortigua los cambios"
        },
        {
          kind: "testPh",
          en: "pH stays steadier",
          "es-ES": "El pH se mantiene más estable"
        }
      ],
      [
        {
          kind: "testTa",
          en: "Measure alkalinity",
          "es-ES": "Mide la alcalinidad"
        },
        {
          kind: "phScale",
          en: "An adjustment can affect pH",
          "es-ES": "Un ajuste puede afectar al pH"
        }
      ],
      [
        {
          kind: "bubbles",
          en: "Jets and water features add air",
          "es-ES": "Las boquillas y fuentes incorporan aire"
        },
        {
          kind: "phHigh",
          en: "pH may rise",
          "es-ES": "El pH puede subir"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Record one change",
          "es-ES": "Anota un solo cambio"
        },
        {
          kind: "repeat",
          en: "Retest before adjusting again",
          "es-ES": "Vuelve a medir antes de otro ajuste"
        }
      ]
    ]
  },
  {
    id: "L28",
    chapterId: "C06",
    title: {
      en: "Calcium and Scale",
      "es-ES": "Calcio y cal"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Calcium is in water",
          body: "Some pool surfaces need enough calcium."
        },
        {
          index: 1,
          title: "Too much can build scale",
          body: "White crust can form on walls or tiles."
        },
        {
          index: 2,
          title: "Too little can hurt some finishes",
          body: "Pool surface type matters."
        },
        {
          index: 3,
          title: "Use the full picture",
          body: "pH, heat, and other readings also affect scale."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El agua tiene calcio",
          body: "Algunas superficies necesitan cierta cantidad de calcio."
        },
        {
          index: 1,
          title: "Mucho puede dejar cal",
          body: "Puede aparecer una costra blanca en paredes o azulejos."
        },
        {
          index: 2,
          title: "Poco puede dañar acabados",
          body: "Importa el material de tu piscina."
        },
        {
          index: 3,
          title: "Mira todos los valores",
          body: "El pH, el calor y otros datos también influyen en la cal."
        }
      ]
    },
    description: {
      en: "Learn why calcium hardness matters for the pool surface and what hard white buildup can tell you.",
      "es-ES": "Aprende por qué importa la dureza cálcica para el revestimiento y qué pistas dejan los depósitos blancos de cal."
    },
    illustrations: [
      [
        {
          kind: "testCh",
          en: "Calcium dissolved in the water",
          "es-ES": "Calcio disuelto en el agua"
        }
      ],
      [
        {
          kind: "scale",
          en: "White mineral buildup",
          "es-ES": "Depósitos blancos de cal"
        },
        {
          kind: "testCh",
          en: "Check calcium hardness",
          "es-ES": "Comprueba la dureza cálcica"
        }
      ],
      [
        {
          kind: "surface",
          en: "Pool finish matters",
          "es-ES": "El revestimiento importa"
        },
        {
          kind: "testCh",
          en: "Check the target for your finish",
          "es-ES": "Consulta el objetivo para tu acabado"
        }
      ],
      [
        {
          kind: "testPh",
          en: "pH",
          "es-ES": "pH"
        },
        {
          kind: "testCh",
          en: "Calcium hardness",
          "es-ES": "Dureza cálcica"
        },
        {
          kind: "sun",
          en: "Water temperature",
          "es-ES": "Temperatura del agua"
        }
      ]
    ]
  },
  {
    id: "L29",
    chapterId: "C06",
    title: {
      en: "Use Readings Together",
      "es-ES": "Lee los valores juntos"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "One number is not enough",
          body: "A result can depend on other water readings."
        },
        {
          index: 1,
          title: "Start with sanitizer and pH",
          body: "These are key checks for healthy swimming."
        },
        {
          index: 2,
          title: "Know your pool",
          body: "Surface, sanitizer, sun, and climate can change care needs."
        },
        {
          index: 3,
          title: "Change one thing",
          body: "Follow the product label and your equipment manual. Retest after each correction before making another change."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Un dato no basta",
          body: "Un resultado puede depender de otros valores del agua."
        },
        {
          index: 1,
          title: "Empieza por desinfectante y pH",
          body: "Son claves para un baño más sano."
        },
        {
          index: 2,
          title: "Conoce tu piscina",
          body: "La superficie, el sol y el clima cambian sus cuidados."
        },
        {
          index: 3,
          title: "Haz un cambio cada vez",
          body: "Sigue la etiqueta y el manual de tu equipo. Vuelve a medir después de cada ajuste antes de hacer otro."
        }
      ]
    },
    description: {
      en: "Put several readings together and make one change at a time so you can see what actually helped.",
      "es-ES": "Interpreta varios valores juntos y haz un cambio cada vez para saber qué ha funcionado."
    },
    illustrations: [
      [
        {
          kind: "testPair",
          en: "Check more than one reading",
          "es-ES": "Comprueba más de un valor"
        },
        {
          kind: "review",
          en: "Look at them together",
          "es-ES": "Míralos en conjunto"
        }
      ],
      [
        {
          kind: "testCl",
          en: "Start with your sanitizer",
          "es-ES": "Empieza por el desinfectante"
        },
        {
          kind: "testPh",
          en: "Check pH next",
          "es-ES": "Comprueba también el pH"
        }
      ],
      [
        {
          kind: "surface",
          en: "Surface type",
          "es-ES": "Revestimiento"
        },
        {
          kind: "saltCell",
          en: "Equipment type",
          "es-ES": "Tipo de equipo"
        },
        {
          kind: "sun",
          en: "Sun and weather",
          "es-ES": "Sol y tiempo"
        }
      ],
      [
        {
          kind: "book",
          en: "Follow the label",
          "es-ES": "Sigue la etiqueta"
        },
        {
          kind: "repeat",
          en: "Change one thing, then retest",
          "es-ES": "Cambia una cosa y repite la prueba"
        }
      ]
    ]
  },
  {
    id: "L30",
    chapterId: "C07",
    title: {
      en: "Troubleshoot Cloudy Water",
      "es-ES": "Soluciona el agua turbia"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Start with a fresh test",
          body: "Check sanitizer and pH before choosing a fix."
        },
        {
          index: 1,
          title: "Check the flow",
          body: "Weak flow may leave dirt in the water."
        },
        {
          index: 2,
          title: "Look at the filter",
          body: "A dirty or damaged filter may not clean well."
        },
        {
          index: 3,
          title: "Check again",
          body: "Clear water is not proof that sanitizer is safe."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Empieza con pruebas nuevas",
          body: "Mide el desinfectante y el pH antes de elegir qué hacer."
        },
        {
          index: 1,
          title: "Revisa el caudal",
          body: "Si el agua se mueve poco, la suciedad puede quedarse."
        },
        {
          index: 2,
          title: "Mira el filtro",
          body: "Si está sucio o roto, quizá no limpie bien."
        },
        {
          index: 3,
          title: "Vuelve a medir",
          body: "Ver el agua clara no demuestra que el desinfectante sea seguro."
        }
      ]
    },
    description: {
      en: "Use a fresh test, return flow, and filter pressure to figure out where to start with cloudy water.",
      "es-ES": "Usa un análisis reciente, el caudal y la presión del filtro para saber por dónde empezar si el agua está turbia."
    },
    illustrations: [
      [
        {
          kind: "haze",
          en: "Notice the cloudiness",
          "es-ES": "Observa la turbidez"
        },
        {
          kind: "testPair",
          en: "Take fresh chlorine and pH readings",
          "es-ES": "Vuelve a medir cloro y pH"
        }
      ],
      [
        {
          kind: "jet",
          en: "Compare with normal flow",
          "es-ES": "Compara con el caudal habitual"
        },
        {
          kind: "jetWeak",
          en: "Notice weak return jets",
          "es-ES": "Fíjate si las boquillas pierden fuerza"
        }
      ],
      [
        {
          kind: "filter",
          en: "Identify the filter",
          "es-ES": "Identifica el filtro"
        },
        {
          kind: "gauge",
          en: "Read pressure from the outside",
          "es-ES": "Lee la presión desde fuera"
        }
      ],
      [
        {
          kind: "repeat",
          en: "Recheck chemistry",
          "es-ES": "Vuelve a analizar el agua"
        },
        {
          kind: "clear",
          en: "Check deep-end visibility",
          "es-ES": "Comprueba la visibilidad del fondo"
        }
      ]
    ]
  },
  {
    id: "L31",
    chapterId: "C07",
    title: {
      en: "Troubleshoot Green Water",
      "es-ES": "Soluciona el agua verde"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Confirm what is green",
          body: "Algae, metals, and other causes need different care."
        },
        {
          index: 1,
          title: "Test before treating",
          body: "Record sanitizer, pH, and other needed readings."
        },
        {
          index: 2,
          title: "Do not add random shock",
          body: "Use only a safe plan for your pool and product."
        },
        {
          index: 3,
          title: "Brush and recheck",
          body: "Follow the plan and test again before opening the pool."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Comprueba qué está verde",
          body: "Las algas, los metales y otras causas necesitan cuidados distintos."
        },
        {
          index: 1,
          title: "Mide antes de tratar",
          body: "Anota el desinfectante, el pH y los demás valores necesarios."
        },
        {
          index: 2,
          title: "No añadas cloro de choque al azar",
          body: "Sigue un plan seguro para tu piscina y ese producto."
        },
        {
          index: 3,
          title: "Cepilla y revisa",
          body: "Sigue el plan y vuelve a medir antes de abrir la piscina."
        }
      ]
    },
    description: {
      en: "Check the shade of green, brush a spot if appropriate, and test the water before choosing a treatment.",
      "es-ES": "Observa el tono verde, cepilla una zona si procede y analiza el agua antes de elegir un tratamiento."
    },
    illustrations: [
      [
        {
          kind: "green",
          en: "Green tint in the water",
          "es-ES": "Tono verde en el agua"
        },
        {
          kind: "greenSpot",
          en: "Green patches on a surface",
          "es-ES": "Zonas verdes sobre el revestimiento"
        }
      ],
      [
        {
          kind: "testCl",
          en: "Free chlorine",
          "es-ES": "Cloro libre"
        },
        {
          kind: "testPh",
          en: "pH",
          "es-ES": "pH"
        },
        {
          kind: "testCya",
          en: "Stabilizer",
          "es-ES": "Estabilizante"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Match treatment to readings",
          "es-ES": "Basa el tratamiento en los resultados"
        },
        {
          kind: "book",
          en: "Read the product directions",
          "es-ES": "Lee las indicaciones del producto"
        }
      ],
      [
        {
          kind: "brush",
          en: "Brush a small area if appropriate",
          "es-ES": "Cepilla una zona pequeña si procede"
        },
        {
          kind: "repeat",
          en: "Check what changed",
          "es-ES": "Revisa qué ha cambiado"
        }
      ]
    ]
  },
  {
    id: "L32",
    chapterId: "C07",
    title: {
      en: "Find the Cause of Stains",
      "es-ES": "Busca la causa de una mancha"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Color is one clue",
          body: "Brown, green, or black marks can have many causes."
        },
        {
          index: 1,
          title: "Where is the mark?",
          body: "Walls, steps, and the waterline tell different stories."
        },
        {
          index: 2,
          title: "Ask what changed",
          body: "Rain, new water, or recent products may matter."
        },
        {
          index: 3,
          title: "Test before products",
          body: "The wrong stain product can waste money or cause harm."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El color es solo una pista",
          body: "Las marcas marrones, verdes o negras pueden tener muchas causas."
        },
        {
          index: 1,
          title: "¿Dónde está la marca?",
          body: "Las paredes, los escalones y la línea de agua dan pistas distintas."
        },
        {
          index: 2,
          title: "Piensa qué cambió",
          body: "La lluvia, el agua nueva o un producto reciente pueden importar."
        },
        {
          index: 3,
          title: "Mide antes de comprar",
          body: "Un producto inadecuado puede gastar dinero o hacer daño."
        }
      ]
    },
    description: {
      en: "Use the color, location, and timing of a stain to decide what to test before trying a remover.",
      "es-ES": "Usa el color, el lugar y el momento en que apareció la mancha para decidir qué analizar antes de intentar quitarla."
    },
    illustrations: [
      [
        {
          kind: "greenSpot",
          en: "Green mark",
          "es-ES": "Mancha verde"
        },
        {
          kind: "brownSpot",
          en: "Brown mark",
          "es-ES": "Mancha marrón"
        },
        {
          kind: "camera",
          en: "Record the color",
          "es-ES": "Registra el color"
        }
      ],
      [
        {
          kind: "steps",
          en: "On a step",
          "es-ES": "En un escalón"
        },
        {
          kind: "stains",
          en: "At the waterline",
          "es-ES": "En la línea de agua"
        },
        {
          kind: "floorDirt",
          en: "On the floor",
          "es-ES": "En el fondo"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Note when it appeared",
          "es-ES": "Anota cuándo apareció"
        },
        {
          kind: "rain",
          en: "Think about recent changes",
          "es-ES": "Piensa en cambios recientes"
        }
      ],
      [
        {
          kind: "sample",
          en: "Take a fresh sample",
          "es-ES": "Toma una muestra nueva"
        },
        {
          kind: "testMetal",
          en: "Check for metals if indicated",
          "es-ES": "Analiza si hay metales si procede"
        }
      ]
    ]
  },
  {
    id: "L33",
    chapterId: "C07",
    title: {
      en: "Foam, Bubbles, and Milky Water",
      "es-ES": "Espuma, burbujas y agua blanca"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Foam is not always algae",
          body: "Soap and other waste can cause foam."
        },
        {
          index: 1,
          title: "Tiny bubbles look white",
          body: "Air from a return jet can make water seem milky."
        },
        {
          index: 2,
          title: "Watch when it happens",
          body: "Does it start only when the pump runs?"
        },
        {
          index: 3,
          title: "Check the cause",
          body: "Do not add a clarifier until you know what is wrong."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La espuma no siempre son algas",
          body: "El jabón y otros restos pueden hacer espuma."
        },
        {
          index: 1,
          title: "Las burbujas parecen blancas",
          body: "El aire de una boquilla puede volver el agua blanquecina."
        },
        {
          index: 2,
          title: "Mira cuándo ocurre",
          body: "¿Pasa solo cuando funciona la bomba?"
        },
        {
          index: 3,
          title: "Busca la causa",
          body: "No añadas un clarificante sin saber qué falla."
        }
      ]
    },
    description: {
      en: "Tell surface foam from tiny air bubbles and notice whether the change starts when the pump turns on.",
      "es-ES": "Distingue la espuma de la superficie de las burbujas pequeñas y fíjate si aparecen al arrancar la bomba."
    },
    illustrations: [
      [
        {
          kind: "foam",
          en: "Foam sits on the surface",
          "es-ES": "La espuma queda en la superficie"
        },
        {
          kind: "greenSpot",
          en: "Check for other signs of algae",
          "es-ES": "Busca otras señales de algas"
        }
      ],
      [
        {
          kind: "bubbles",
          en: "Air bubbles can look white",
          "es-ES": "Las burbujas de aire pueden parecer blancas"
        },
        {
          kind: "clear",
          en: "See if the appearance clears",
          "es-ES": "Observa si se aclara"
        }
      ],
      [
        {
          kind: "pump",
          en: "Note when the pump starts",
          "es-ES": "Fíjate en cuándo arranca la bomba"
        },
        {
          kind: "clock",
          en: "Watch when bubbles show up",
          "es-ES": "Observa cuándo salen burbujas"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Check chemistry",
          "es-ES": "Comprueba los valores"
        },
        {
          kind: "jet",
          en: "Observe circulation",
          "es-ES": "Observa la circulación"
        }
      ]
    ]
  },
  {
    id: "L34",
    chapterId: "C07",
    title: {
      en: "Smells and Eye Discomfort",
      "es-ES": "Olores y ojos irritados"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Strong smell has causes",
          body: "A chlorine odor can be linked to combined chlorine."
        },
        {
          index: 1,
          title: "Red eyes need a check",
          body: "Poor pH or other water issues may irritate swimmers."
        },
        {
          index: 2,
          title: "Get fresh readings",
          body: "Test sanitizer and pH instead of guessing by smell."
        },
        {
          index: 3,
          title: "Leave unsafe water",
          body: "Stop swimming until the cause is checked."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Los olores tienen causas",
          body: "El olor a cloro puede venir del cloro combinado."
        },
        {
          index: 1,
          title: "Los ojos rojos dan una pista",
          body: "Un pH malo u otros fallos pueden irritar."
        },
        {
          index: 2,
          title: "Consigue valores nuevos",
          body: "Mide el desinfectante y el pH. No te fíes del olor."
        },
        {
          index: 3,
          title: "Sal del agua insegura",
          body: "No os bañéis hasta revisar la causa."
        }
      ]
    },
    description: {
      en: "Treat a strong smell or irritated eyes as a reason to step out and check fresh chlorine and pH readings.",
      "es-ES": "Si hay un olor fuerte o irritación en los ojos, sal del agua y vuelve a medir el cloro y el pH."
    },
    illustrations: [
      [
        {
          kind: "odor",
          en: "A strong smell is a clue",
          "es-ES": "Un olor fuerte es una pista"
        },
        {
          kind: "testCc",
          en: "Check combined chlorine",
          "es-ES": "Comprueba el cloro combinado"
        }
      ],
      [
        {
          kind: "eye",
          en: "Eye irritation",
          "es-ES": "Irritación ocular"
        },
        {
          kind: "testPh",
          en: "Check pH",
          "es-ES": "Comprueba el pH"
        }
      ],
      [
        {
          kind: "sample",
          en: "Use a new sample",
          "es-ES": "Usa una muestra nueva"
        },
        {
          kind: "testPair",
          en: "Check chlorine and pH",
          "es-ES": "Comprueba cloro y pH"
        }
      ],
      [
        {
          kind: "lock",
          en: "Get out of the water",
          "es-ES": "Sal del agua"
        },
        {
          kind: "phone",
          en: "Get help if symptoms are serious",
          "es-ES": "Pide ayuda si los síntomas son graves"
        }
      ]
    ]
  },
  {
    id: "L35",
    chapterId: "C07",
    title: {
      en: "Know When to Recheck",
      "es-ES": "Cuándo volver a comprobar"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Follow the product label",
          body: "Wait and retest as the product directs."
        },
        {
          index: 1,
          title: "Water must circulate",
          body: "Many treatments need water flow, when equipment is safe."
        },
        {
          index: 2,
          title: "Check for real change",
          body: "Look at both water clarity and test results."
        },
        {
          index: 3,
          title: "Swim Status comes last",
          body: "Do not reopen based on time alone."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Sigue la etiqueta",
          body: "Espera y repite las pruebas como indica el producto."
        },
        {
          index: 1,
          title: "El agua debe moverse",
          body: "Muchos tratamientos necesitan circulación si el equipo es seguro."
        },
        {
          index: 2,
          title: "Comprueba el cambio",
          body: "Revisa la claridad del agua y los resultados de las pruebas."
        },
        {
          index: 3,
          title: "Lo último es el estado de baño",
          body: "No abras la piscina solo porque ha pasado un tiempo."
        }
      ]
    },
    description: {
      en: "Learn when to retest after a treatment and what to verify before reopening the pool.",
      "es-ES": "Aprende cuándo volver a analizar después de un tratamiento y qué comprobar antes de reabrir la piscina."
    },
    illustrations: [
      [
        {
          kind: "book",
          en: "Follow the product label",
          "es-ES": "Sigue la etiqueta"
        },
        {
          kind: "clock",
          en: "Observe the re-entry wait",
          "es-ES": "Respeta el plazo antes del baño"
        }
      ],
      [
        {
          kind: "flowLoop",
          en: "Give the treatment time to circulate",
          "es-ES": "Deja circular el tratamiento el tiempo indicado"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Compare the fresh readings",
          "es-ES": "Compara los valores recientes"
        },
        {
          kind: "repeat",
          en: "Check if the adjustment worked",
          "es-ES": "Comprueba si el ajuste funcionó"
        }
      ],
      [
        {
          kind: "clear",
          en: "Confirm visibility",
          "es-ES": "Confirma la visibilidad"
        },
        {
          kind: "phone",
          en: "Check swim status after retesting",
          "es-ES": "Consulta el estado del baño tras repetir"
        }
      ]
    ]
  },
  {
    id: "L36",
    chapterId: "C08",
    title: {
      en: "Care for Your Filter",
      "es-ES": "Cuida tu filtro"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Know the type",
          body: "Cartridge, sand, and DE filters need different care."
        },
        {
          index: 1,
          title: "Watch pressure safely",
          body: "A new pressure reading may show the filter needs a check."
        },
        {
          index: 2,
          title: "Never rush the lid",
          body: "A filter under pressure can hurt you."
        },
        {
          index: 3,
          title: "Use maker steps",
          body: "Stop and call a pro if you do not know the safe process."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Conoce el tipo",
          body: "Los filtros de cartucho, arena y diatomeas necesitan cuidados distintos."
        },
        {
          index: 1,
          title: "Mira la presión sin riesgo",
          body: "Un cambio en la presión puede pedir una revisión."
        },
        {
          index: 2,
          title: "No abras la tapa deprisa",
          body: "Un filtro con presión puede hacerte daño."
        },
        {
          index: 3,
          title: "Sigue el manual",
          body: "Para y llama a un profesional si no sabes cómo hacerlo con seguridad."
        }
      ]
    },
    description: {
      en: "Identify your filter type, read the gauge from the outside, and find the instructions for your model.",
      "es-ES": "Identifica el tipo de filtro, lee el manómetro desde fuera y busca las instrucciones de tu modelo."
    },
    illustrations: [
      [
        {
          kind: "cartridge",
          en: "Cartridge",
          "es-ES": "Cartucho"
        },
        {
          kind: "sandFilter",
          en: "Sand",
          "es-ES": "Arena"
        },
        {
          kind: "deFilter",
          en: "Diatomaceous earth",
          "es-ES": "Tierra de diatomeas"
        }
      ],
      [
        {
          kind: "gauge",
          en: "Read the outside gauge",
          "es-ES": "Lee el manómetro desde fuera"
        },
        {
          kind: "clipboard",
          en: "Compare with your clean baseline",
          "es-ES": "Compara con la presión del filtro limpio"
        }
      ],
      [
        {
          kind: "filter",
          en: "A filter can hold pressure",
          "es-ES": "Un filtro puede retener presión"
        },
        {
          kind: "lock",
          en: "Leave the lid closed",
          "es-ES": "Deja cerrada la tapa"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Find your model",
          "es-ES": "Busca tu modelo"
        },
        {
          kind: "book",
          en: "Follow its service instructions",
          "es-ES": "Sigue las instrucciones de mantenimiento"
        }
      ]
    ]
  },
  {
    id: "L37",
    chapterId: "C08",
    title: {
      en: "Why Flow Gets Weak",
      "es-ES": "Por qué baja el caudal"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Look at water level",
          body: "Low water may affect the skimmer and pump."
        },
        {
          index: 1,
          title: "Look at baskets",
          body: "Clogs can make it hard for water to move."
        },
        {
          index: 2,
          title: "Watch for air",
          body: "Bubbles or lost prime can point to a problem."
        },
        {
          index: 3,
          title: "Do not force it",
          body: "Turn off unsafe gear and ask a pro before opening lines."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Mira el nivel del agua",
          body: "Si está bajo, puede afectar al skimmer y a la bomba."
        },
        {
          index: 1,
          title: "Mira las cestas",
          body: "Los atascos pueden frenar el agua."
        },
        {
          index: 2,
          title: "Busca aire",
          body: "Las burbujas o una bomba que pierde agua pueden indicar un problema."
        },
        {
          index: 3,
          title: "No lo fuerces",
          body: "Apaga el equipo si es peligroso y consulta antes de abrir las tuberías."
        }
      ]
    },
    description: {
      en: "Check water level, baskets, and signs of air when the jets are weaker than usual.",
      "es-ES": "Comprueba el nivel, los cestos y si hay aire cuando las boquillas tienen menos fuerza de lo normal."
    },
    illustrations: [
      [
        {
          kind: "skimmerLow",
          en: "Water below the skimmer",
          "es-ES": "Agua por debajo del skimmer"
        },
        {
          kind: "skimmer",
          en: "Compare with your normal level",
          "es-ES": "Compara con el nivel habitual"
        }
      ],
      [
        {
          kind: "basket",
          en: "Check for leaves in baskets",
          "es-ES": "Busca hojas en los cestos"
        }
      ],
      [
        {
          kind: "bubbles",
          en: "Steady bubbles at returns",
          "es-ES": "Burbujas continuas en las boquillas"
        },
        {
          kind: "pump",
          en: "Look and listen from outside",
          "es-ES": "Mira y escucha desde fuera"
        }
      ],
      [
        {
          kind: "lock",
          en: "Avoid forcing equipment",
          "es-ES": "No fuerces el equipo"
        },
        {
          kind: "phone",
          en: "Ask for help if flow stays weak",
          "es-ES": "Pide ayuda si sigue faltando caudal"
        }
      ]
    ]
  },
  {
    id: "L38",
    chapterId: "C08",
    title: {
      en: "Plan Pump Run Time",
      "es-ES": "Cuánto debe funcionar la bomba"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Moving water helps",
          body: "Flow lets the pool filter and sanitizer system work."
        },
        {
          index: 1,
          title: "There is no magic number",
          body: "Pump time depends on equipment and pool use."
        },
        {
          index: 2,
          title: "Weather changes needs",
          body: "Heat and lots of swimmers may need more care."
        },
        {
          index: 3,
          title: "Use a plan",
          body: "Follow equipment guidance and watch test results and flow."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Mover el agua ayuda",
          body: "El caudal permite trabajar al filtro y al desinfectante."
        },
        {
          index: 1,
          title: "No hay una cifra mágica",
          body: "Las horas dependen del equipo y de cómo se use la piscina."
        },
        {
          index: 2,
          title: "El tiempo cambia el plan",
          body: "El calor y muchos bañistas pueden pedir más cuidado."
        },
        {
          index: 3,
          title: "Sigue un plan",
          body: "Lee el manual y observa el caudal y los resultados del agua."
        }
      ]
    },
    description: {
      en: "Build a pump schedule around how your pool is used, its equipment, and what the water looks like.",
      "es-ES": "Ajusta el horario de la bomba según el uso, el equipo y el aspecto del agua."
    },
    illustrations: [
      [
        {
          kind: "flowLoop",
          en: "Moving water passes through the filter",
          "es-ES": "El agua en movimiento pasa por el filtro"
        }
      ],
      [
        {
          kind: "clock",
          en: "Pump hours vary by pool",
          "es-ES": "El horario depende de la piscina"
        },
        {
          kind: "filter",
          en: "Start with your equipment guidance",
          "es-ES": "Consulta las indicaciones de tu equipo"
        }
      ],
      [
        {
          kind: "sun",
          en: "Heat and more use",
          "es-ES": "Calor y más uso"
        },
        {
          kind: "rain",
          en: "Weather changes",
          "es-ES": "Cambios de tiempo"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Set the run schedule",
          "es-ES": "Fija el horario"
        },
        {
          kind: "review",
          en: "Review water and flow",
          "es-ES": "Revisa el agua y el caudal"
        }
      ]
    ]
  },
  {
    id: "L39",
    chapterId: "C08",
    title: {
      en: "Spot a Leak or Air Problem",
      "es-ES": "Detecta fugas y entrada de aire"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Water drops for reasons",
          body: "Splashing and sun can lower the water level."
        },
        {
          index: 1,
          title: "Look for wet spots",
          body: "Damp ground or water near equipment can be clues."
        },
        {
          index: 2,
          title: "Air bubbles matter",
          body: "New bubbles from return jets can point to air getting in."
        },
        {
          index: 3,
          title: "Know your limit",
          body: "Never dig near wires or take apart pressured plumbing."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El agua baja por varias causas",
          body: "Las salpicaduras y el sol pueden reducir el nivel."
        },
        {
          index: 1,
          title: "Busca zonas mojadas",
          body: "La tierra húmeda o el agua junto al equipo pueden dar pistas."
        },
        {
          index: 2,
          title: "Las burbujas importan",
          body: "Burbujas nuevas en las boquillas pueden indicar entrada de aire."
        },
        {
          index: 3,
          title: "Conoce tus límites",
          body: "No caves cerca de cables ni desmontes tuberías con presión."
        }
      ]
    },
    description: {
      en: "Use water loss, wet spots on the equipment pad, and persistent bubbles as clues when asking for help.",
      "es-ES": "Fíjate en la pérdida de agua, la humedad junto al equipo y las burbujas continuas para explicar el problema si pides ayuda."
    },
    illustrations: [
      [
        {
          kind: "sun",
          en: "Evaporation",
          "es-ES": "Evaporación"
        },
        {
          kind: "skimmerLow",
          en: "A falling waterline",
          "es-ES": "Nivel de agua en descenso"
        },
        {
          kind: "leak",
          en: "Possible water loss",
          "es-ES": "Posible pérdida de agua"
        }
      ],
      [
        {
          kind: "puddle",
          en: "Look for fresh wet spots",
          "es-ES": "Busca zonas que se hayan mojado"
        },
        {
          kind: "leak",
          en: "Check around pipe joints from outside",
          "es-ES": "Mira alrededor de las uniones desde fuera"
        }
      ],
      [
        {
          kind: "bubbles",
          en: "Recurring air bubbles",
          "es-ES": "Burbujas de aire repetidas"
        },
        {
          kind: "jet",
          en: "Compare with normal return flow",
          "es-ES": "Compara con el caudal habitual"
        }
      ],
      [
        {
          kind: "camera",
          en: "Document what you can see",
          "es-ES": "Documenta lo que ves"
        },
        {
          kind: "phone",
          en: "Call for help with persistent changes",
          "es-ES": "Pide ayuda si el cambio continúa"
        }
      ]
    ]
  },
  {
    id: "L40",
    chapterId: "C08",
    title: {
      en: "Heaters and Cleaners",
      "es-ES": "Calentadores y limpiafondos"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Heaters warm water",
          body: "They also need good flow and safe setup."
        },
        {
          index: 1,
          title: "Cleaners move dirt",
          body: "Robots, suction tools, and pressure cleaners work differently."
        },
        {
          index: 2,
          title: "Watch for errors",
          body: "A warning light or new sound deserves a check."
        },
        {
          index: 3,
          title: "Leave repairs to pros",
          body: "Do not open gas, electrical, or pressure parts."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El calentador calienta el agua",
          body: "También necesita buen caudal y una instalación segura."
        },
        {
          index: 1,
          title: "El limpiafondos quita suciedad",
          body: "Robots y equipos de aspiración funcionan de forma distinta."
        },
        {
          index: 2,
          title: "Atiende a las alertas",
          body: "Una luz de aviso o un ruido nuevo pide revisión."
        },
        {
          index: 3,
          title: "Las reparaciones son para profesionales",
          body: "No abras piezas de gas, electricidad o presión."
        }
      ]
    },
    description: {
      en: "Find out what the heater and cleaner do, and what to write down before calling about a fault.",
      "es-ES": "Descubre para qué sirven el calentador y el limpiafondos y qué datos anotar antes de llamar por una avería."
    },
    illustrations: [
      [
        {
          kind: "heater",
          en: "Pool heater",
          "es-ES": "Calentador de piscina"
        },
        {
          kind: "spa",
          en: "Warmer water",
          "es-ES": "Agua más caliente"
        }
      ],
      [
        {
          kind: "robot",
          en: "Cleaner picks up floor debris",
          "es-ES": "El limpiafondos recoge la suciedad del fondo"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Note the equipment model",
          "es-ES": "Anota el modelo"
        },
        {
          kind: "phone",
          en: "Record the error message",
          "es-ES": "Registra el mensaje de error"
        }
      ],
      [
        {
          kind: "lock",
          en: "Leave internal repairs to a pro",
          "es-ES": "Deja las reparaciones internas a un profesional"
        },
        {
          kind: "phone",
          en: "Share the fault and model",
          "es-ES": "Comparte el fallo y el modelo"
        }
      ]
    ]
  },
  {
    id: "L41",
    chapterId: "C09",
    title: {
      en: "How Saltwater Works",
      "es-ES": "Cómo funciona una piscina salada"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Salt does not clean alone",
          body: "A salt system turns salt into chlorine."
        },
        {
          index: 1,
          title: "The cell does the work",
          body: "A powered cell helps make chlorine in flowing water."
        },
        {
          index: 2,
          title: "Output can change",
          body: "More pool use may need more sanitizer."
        },
        {
          index: 3,
          title: "Still test",
          body: "Salt pools need chlorine and pH tests too."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La sal sola no limpia",
          body: "El equipo de sal convierte la sal en cloro."
        },
        {
          index: 1,
          title: "La célula hace el trabajo",
          body: "Una pieza eléctrica ayuda a fabricar cloro cuando pasa agua."
        },
        {
          index: 2,
          title: "La producción puede cambiar",
          body: "Si se usa más la piscina, puede hacer falta más desinfectante."
        },
        {
          index: 3,
          title: "Sigue midiendo",
          body: "En una piscina salada también hay que medir cloro y pH."
        }
      ]
    },
    description: {
      en: "See how the salt cell makes chlorine and why you still need to test the water.",
      "es-ES": "Descubre cómo la célula salina produce cloro y por qué sigue haciendo falta analizar el agua."
    },
    illustrations: [
      [
        {
          kind: "saltCrystal",
          en: "Salt in the water",
          "es-ES": "Sal en el agua"
        },
        {
          kind: "testCl",
          en: "Check the chlorine it produces",
          "es-ES": "Mide el cloro que se produce"
        }
      ],
      [
        {
          kind: "saltCell",
          en: "Water passes through the cell",
          "es-ES": "El agua pasa por la célula"
        },
        {
          kind: "testCl",
          en: "The cell produces chlorine",
          "es-ES": "La célula produce cloro"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Check the system’s output setting",
          "es-ES": "Comprueba el ajuste de producción"
        },
        {
          kind: "clock",
          en: "Run time affects output",
          "es-ES": "El tiempo de funcionamiento afecta a la producción"
        }
      ],
      [
        {
          kind: "testCl",
          en: "Measure the free chlorine",
          "es-ES": "Mide el cloro libre"
        },
        {
          kind: "testPh",
          en: "Check pH too",
          "es-ES": "Comprueba también el pH"
        }
      ]
    ]
  },
  {
    id: "L42",
    chapterId: "C09",
    title: {
      en: "Salt Is Only One Reading",
      "es-ES": "La sal es solo un dato"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Salt helps the cell",
          body: "Too little or too much can affect the system."
        },
        {
          index: 1,
          title: "Use your maker's range",
          body: "Salt targets are not the same for every cell."
        },
        {
          index: 2,
          title: "Check chlorine too",
          body: "A good salt result does not mean safe chlorine."
        },
        {
          index: 3,
          title: "Check pH",
          body: "Salt pools can still have pH changes."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La sal ayuda a la célula",
          body: "Si hay poca o demasiada, el equipo puede fallar."
        },
        {
          index: 1,
          title: "Sigue el rango del fabricante",
          body: "No todos los equipos necesitan la misma cantidad de sal."
        },
        {
          index: 2,
          title: "Revisa también el cloro",
          body: "Tener la sal correcta no asegura un nivel seguro de cloro."
        },
        {
          index: 3,
          title: "Revisa el pH",
          body: "En piscinas saladas el pH también cambia."
        }
      ]
    },
    description: {
      en: "Compare your salt reading with your generator’s manual and check chlorine and pH as well.",
      "es-ES": "Compara la sal con el intervalo del manual del clorador y comprueba también el cloro y el pH."
    },
    illustrations: [
      [
        {
          kind: "saltCrystal",
          en: "Measure salinity",
          "es-ES": "Mide la salinidad"
        },
        {
          kind: "saltCell",
          en: "The cell needs a suitable salt level",
          "es-ES": "La célula necesita una salinidad adecuada"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Identify the generator model",
          "es-ES": "Identifica el modelo del clorador"
        },
        {
          kind: "book",
          en: "Find its salt range",
          "es-ES": "Busca el intervalo de sal"
        }
      ],
      [
        {
          kind: "saltCrystal",
          en: "Salt reading",
          "es-ES": "Medición de sal"
        },
        {
          kind: "testCl",
          en: "Free-chlorine reading",
          "es-ES": "Medición de cloro libre"
        }
      ],
      [
        {
          kind: "testPh",
          en: "Include pH in the water check",
          "es-ES": "Incluye el pH en el análisis"
        }
      ]
    ]
  },
  {
    id: "L43",
    chapterId: "C09",
    title: {
      en: "Salt Cell Care",
      "es-ES": "Cuida la célula de sal"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Cells can build scale",
          body: "White buildup may slow the salt system."
        },
        {
          index: 1,
          title: "Read cell alerts",
          body: "A warning may mean low flow, salt, or a cell issue."
        },
        {
          index: 2,
          title: "Do not guess with acid",
          body: "Cell cleaning must follow the maker's exact guide."
        },
        {
          index: 3,
          title: "Call a pro for repairs",
          body: "Never open powered gear or mix cleaning chemicals."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Puede aparecer cal",
          body: "Una capa blanca puede hacer que el equipo funcione peor."
        },
        {
          index: 1,
          title: "Lee las alertas",
          body: "Un aviso puede indicar poco caudal, sal o un fallo de la célula."
        },
        {
          index: 2,
          title: "No uses ácido sin saber",
          body: "La limpieza debe seguir los pasos exactos del fabricante."
        },
        {
          index: 3,
          title: "Para reparaciones, llama",
          body: "No abras equipos con corriente ni mezcles productos."
        }
      ]
    },
    description: {
      en: "Recognize scale and alerts on a salt system and know when it makes sense to call a technician.",
      "es-ES": "Reconoce la cal y los avisos del clorador salino y aprende cuándo conviene llamar a un técnico."
    },
    illustrations: [
      [
        {
          kind: "saltCell",
          en: "Chlorinator cell",
          "es-ES": "Célula del clorador"
        },
        {
          kind: "scale",
          en: "Watch for white mineral buildup",
          "es-ES": "Fíjate en los depósitos blancos"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Record the exact model",
          "es-ES": "Anota el modelo exacto"
        },
        {
          kind: "book",
          en: "Look up its warning",
          "es-ES": "Consulta qué significa el aviso"
        }
      ],
      [
        {
          kind: "book",
          en: "Read the model-specific manual",
          "es-ES": "Lee el manual de tu modelo"
        },
        {
          kind: "lock",
          en: "Get help before using acids",
          "es-ES": "Pide ayuda antes de usar ácidos"
        }
      ],
      [
        {
          kind: "saltCell",
          en: "Cell or controller fault",
          "es-ES": "Fallo de la célula o del controlador"
        },
        {
          kind: "phone",
          en: "Call a service technician",
          "es-ES": "Llama a un técnico"
        }
      ]
    ]
  },
  {
    id: "L44",
    chapterId: "C09",
    title: {
      en: "Bromine and Hot Tubs",
      "es-ES": "Bromo y agua de spa"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Bromine is a sanitizer",
          body: "Some spas use it instead of chlorine."
        },
        {
          index: 1,
          title: "Hot water changes care",
          body: "Spas need their own test and safety plan."
        },
        {
          index: 2,
          title: "Do not use pool targets",
          body: "A hot tub may need different sanitizer levels."
        },
        {
          index: 3,
          title: "Keep it separate",
          body: "Pool Tonic must use the correct rules for each water type."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El bromo desinfecta",
          body: "Algunos spas lo usan en lugar de cloro."
        },
        {
          index: 1,
          title: "El agua caliente cambia el cuidado",
          body: "Los spas necesitan pruebas y normas propias."
        },
        {
          index: 2,
          title: "No uses valores de piscina",
          body: "Un jacuzzi puede necesitar otros niveles de desinfectante."
        },
        {
          index: 3,
          title: "No los mezcles",
          body: "Pool Tonic debe usar las normas del tipo de agua correcto."
        }
      ]
    },
    description: {
      en: "Learn why bromine and hot tubs need their own test readings, care instructions, and product choices.",
      "es-ES": "Aprende por qué el bromo y los jacuzzis necesitan sus propias mediciones, instrucciones y productos."
    },
    illustrations: [
      [
        {
          kind: "testBr",
          en: "Bromine sanitizer reading",
          "es-ES": "Medición del desinfectante de bromo"
        }
      ],
      [
        {
          kind: "spa",
          en: "Hot tub holds warmer water",
          "es-ES": "Un jacuzzi contiene agua más caliente"
        },
        {
          kind: "book",
          en: "Use its own care guide",
          "es-ES": "Sigue su propia guía"
        }
      ],
      [
        {
          kind: "testBr",
          en: "Bromine test",
          "es-ES": "Análisis de bromo"
        },
        {
          kind: "testCl",
          en: "Chlorine pools use other targets",
          "es-ES": "Las piscinas de cloro usan otros objetivos"
        }
      ],
      [
        {
          kind: "book",
          en: "Use the directions for each product",
          "es-ES": "Sigue las instrucciones de cada producto"
        },
        {
          kind: "lock",
          en: "Keep products separate",
          "es-ES": "Mantén separados los productos"
        }
      ]
    ]
  },
  {
    id: "L45",
    chapterId: "C10",
    title: {
      en: "After Heavy Rain",
      "es-ES": "Después de mucha lluvia"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Rain adds water",
          body: "It can change water level and some test results."
        },
        {
          index: 1,
          title: "Look for debris",
          body: "Wind and rain may leave leaves and dirt behind."
        },
        {
          index: 2,
          title: "Test again",
          body: "Do not guess what rain did to your pool."
        },
        {
          index: 3,
          title: "Floodwater is different",
          body: "Keep a flooded pool closed and get the right help."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "La lluvia añade agua",
          body: "Puede cambiar el nivel y algunos resultados de las pruebas."
        },
        {
          index: 1,
          title: "Busca hojas y tierra",
          body: "El viento y la lluvia pueden dejar suciedad."
        },
        {
          index: 2,
          title: "Mide otra vez",
          body: "No adivines qué ha cambiado tras la lluvia."
        },
        {
          index: 3,
          title: "Una inundación es distinta",
          body: "Cierra la piscina inundada y busca ayuda adecuada."
        }
      ]
    },
    description: {
      en: "After heavy rain, look at the water level and debris, then retest before making changes.",
      "es-ES": "Tras una lluvia fuerte, revisa el nivel y la suciedad y vuelve a analizar antes de hacer cambios."
    },
    illustrations: [
      [
        {
          kind: "rain",
          en: "Heavy rain",
          "es-ES": "Lluvia intensa"
        },
        {
          kind: "skimmerHigh",
          en: "Water level may rise",
          "es-ES": "El nivel puede subir"
        }
      ],
      [
        {
          kind: "leaves",
          en: "Look for new debris",
          "es-ES": "Busca suciedad nueva"
        },
        {
          kind: "net",
          en: "Remove what you can from the deck",
          "es-ES": "Retira lo que alcances desde el borde"
        }
      ],
      [
        {
          kind: "rain",
          en: "After the rain passes",
          "es-ES": "Cuando pase la lluvia"
        },
        {
          kind: "testPair",
          en: "Check fresh readings",
          "es-ES": "Vuelve a analizar el agua"
        }
      ],
      [
        {
          kind: "greenHaze",
          en: "Possible floodwater entry",
          "es-ES": "Posible entrada de agua de inundación"
        },
        {
          kind: "lock",
          en: "Close the pool and get help",
          "es-ES": "Cierra la piscina y pide ayuda"
        }
      ]
    ]
  },
  {
    id: "L46",
    chapterId: "C10",
    title: {
      en: "Heat and Heavy Pool Use",
      "es-ES": "Calor y muchos bañistas"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Hot days use more sanitizer",
          body: "Sun and swimmers can lower chlorine."
        },
        {
          index: 1,
          title: "Test more often",
          body: "Heat and parties may call for extra water checks."
        },
        {
          index: 2,
          title: "Keep water moving",
          body: "Watch that the equipment is running as it should."
        },
        {
          index: 3,
          title: "Do not guess doses",
          body: "Make changes only from tests and product rules."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El calor gasta desinfectante",
          body: "El sol y los bañistas pueden bajar el cloro."
        },
        {
          index: 1,
          title: "Mide más veces",
          body: "El calor y las fiestas pueden pedir más controles."
        },
        {
          index: 2,
          title: "Mantén el agua en movimiento",
          body: "Vigila que el equipo funcione como debe."
        },
        {
          index: 3,
          title: "No adivines la dosis",
          body: "Haz cambios solo según las pruebas y las normas del producto."
        }
      ]
    },
    description: {
      en: "Learn why hot weather and extra swimmers can change your readings and when to check again.",
      "es-ES": "Aprende por qué el calor y muchos bañistas pueden cambiar los valores y cuándo conviene repetir el análisis."
    },
    illustrations: [
      [
        {
          kind: "sun",
          en: "Strong sun",
          "es-ES": "Sol intenso"
        },
        {
          kind: "swimmers",
          en: "Heavy use",
          "es-ES": "Mucho uso"
        },
        {
          kind: "testLow",
          en: "Sanitizer can fall",
          "es-ES": "El desinfectante puede bajar"
        }
      ],
      [
        {
          kind: "swimmers",
          en: "After a busy swim",
          "es-ES": "Tras mucho uso"
        },
        {
          kind: "repeat",
          en: "Take another water test",
          "es-ES": "Repite el análisis"
        }
      ],
      [
        {
          kind: "pump",
          en: "Check that the pump is running correctly",
          "es-ES": "Comprueba que la bomba funciona bien"
        },
        {
          kind: "jet",
          en: "Watch the flow",
          "es-ES": "Observa el caudal"
        }
      ],
      [
        {
          kind: "testPair",
          en: "Use actual readings",
          "es-ES": "Usa mediciones reales"
        },
        {
          kind: "book",
          en: "Follow the label directions",
          "es-ES": "Sigue las instrucciones de la etiqueta"
        }
      ]
    ]
  },
  {
    id: "L47",
    chapterId: "C10",
    title: {
      en: "Vacation and Guest Pools",
      "es-ES": "Vacaciones y piscinas con huéspedes"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Plan before leaving",
          body: "Check water and equipment before a trip."
        },
        {
          index: 1,
          title: "Arrange care",
          body: "Someone may need to test and check the pool while you are away."
        },
        {
          index: 2,
          title: "Guests need rules",
          body: "Share plain pool safety steps and emergency contacts."
        },
        {
          index: 3,
          title: "Rental rules vary",
          body: "A guest pool may have extra local safety requirements."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Planea antes de irte",
          body: "Revisa el agua y el equipo antes de salir."
        },
        {
          index: 1,
          title: "Deja a alguien a cargo",
          body: "Quizá haga falta que una persona revise el agua mientras no estás."
        },
        {
          index: 2,
          title: "Da normas a los huéspedes",
          body: "Explica la seguridad y comparte teléfonos de emergencia."
        },
        {
          index: 3,
          title: "Las normas cambian",
          body: "Una piscina de alquiler puede tener más requisitos según el lugar."
        }
      ]
    },
    description: {
      en: "Plan who will check the pool while you’re away and what guests need to know before using it.",
      "es-ES": "Decide quién revisará la piscina mientras estás fuera y qué deben saber los invitados antes de usarla."
    },
    illustrations: [
      [
        {
          kind: "calendar",
          en: "Plan before you leave",
          "es-ES": "Planifica antes de marcharte"
        },
        {
          kind: "testPair",
          en: "Check the water and equipment",
          "es-ES": "Revisa el agua y el equipo"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Schedule pool care",
          "es-ES": "Programa el mantenimiento"
        },
        {
          kind: "phone",
          en: "Share your contact details",
          "es-ES": "Comparte tus datos de contacto"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Write simple guest instructions",
          "es-ES": "Escribe instrucciones sencillas para invitados"
        },
        {
          kind: "phone",
          en: "Share who to call",
          "es-ES": "Explica a quién llamar"
        }
      ],
      [
        {
          kind: "book",
          en: "Check local rules for rentals",
          "es-ES": "Consulta las normas locales de alquiler"
        },
        {
          kind: "clipboard",
          en: "Record guest-pool responsibilities",
          "es-ES": "Anota las responsabilidades con los huéspedes"
        }
      ]
    ]
  },
  {
    id: "L48",
    chapterId: "C10",
    title: {
      en: "Cold Weather and Winter",
      "es-ES": "Frío e invierno"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Cold can damage gear",
          body: "Frozen water can crack pipes and parts."
        },
        {
          index: 1,
          title: "Weather rules vary",
          body: "Warm places and cold places need different plans."
        },
        {
          index: 2,
          title: "Ask before you drain",
          body: "Draining can cause serious damage in some pools."
        },
        {
          index: 3,
          title: "Use a winter plan",
          body: "Ask a trained pro when freezing weather is possible."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El frío puede romper piezas",
          body: "El agua helada puede agrietar tubos y equipos."
        },
        {
          index: 1,
          title: "Cada zona es distinta",
          body: "Los lugares cálidos y fríos necesitan planes diferentes."
        },
        {
          index: 2,
          title: "Pregunta antes de vaciar",
          body: "Vaciar la piscina puede causar daños graves."
        },
        {
          index: 3,
          title: "Prepara el invierno",
          body: "Consulta a un profesional si puede llegar a helar."
        }
      ]
    },
    description: {
      en: "Learn what freezing weather can do to the equipment and when to get help making a winter plan.",
      "es-ES": "Aprende qué daños puede causar el frío en el equipo y cuándo pedir ayuda para preparar la piscina para el invierno."
    },
    illustrations: [
      [
        {
          kind: "cold",
          en: "Freezing weather",
          "es-ES": "Heladas"
        },
        {
          kind: "pipe",
          en: "Pipes and equipment can crack",
          "es-ES": "Las tuberías y el equipo pueden agrietarse"
        }
      ],
      [
        {
          kind: "sun",
          en: "Mild conditions",
          "es-ES": "Clima suave"
        },
        {
          kind: "cold",
          en: "Freezing conditions",
          "es-ES": "Condiciones de helada"
        }
      ],
      [
        {
          kind: "skimmerLow",
          en: "Lowering the water can damage some pools",
          "es-ES": "Bajar el nivel puede dañar algunas piscinas"
        },
        {
          kind: "phone",
          en: "Ask before draining",
          "es-ES": "Pregunta antes de vaciar"
        }
      ],
      [
        {
          kind: "calendar",
          en: "Plan ahead of cold weather",
          "es-ES": "Planifica antes de que llegue el frío"
        },
        {
          kind: "book",
          en: "Use equipment-specific instructions",
          "es-ES": "Sigue las indicaciones de tu equipo"
        }
      ]
    ]
  },
  {
    id: "L49",
    chapterId: "C10",
    title: {
      en: "Your Monthly Check",
      "es-ES": "Tu revisión mensual"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Look for wear",
          body: "Check for cracks, stains, and loose parts from a safe spot."
        },
        {
          index: 1,
          title: "Review test history",
          body: "Small changes over time can show a new issue."
        },
        {
          index: 2,
          title: "Check equipment notices",
          body: "Follow maker care dates and service needs."
        },
        {
          index: 3,
          title: "Update your plan",
          body: "Change reminders when weather or pool use changes."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Busca desgaste",
          body: "Mira desde un lugar seguro si hay grietas, manchas o piezas sueltas."
        },
        {
          index: 1,
          title: "Revisa las pruebas antiguas",
          body: "Cambios pequeños pueden avisar de un problema nuevo."
        },
        {
          index: 2,
          title: "Consulta los avisos del equipo",
          body: "Sigue las fechas de cuidado y revisión del fabricante."
        },
        {
          index: 3,
          title: "Cambia el plan si hace falta",
          body: "Ajusta recordatorios según el clima y el uso."
        }
      ]
    },
    description: {
      en: "Check for wear, review recent readings, and use equipment reminders to plan next month’s care.",
      "es-ES": "Busca señales de desgaste, revisa los últimos análisis y usa los avisos del equipo para planificar el mes siguiente."
    },
    illustrations: [
      [
        {
          kind: "stains",
          en: "New marks or wear",
          "es-ES": "Manchas nuevas o desgaste"
        },
        {
          kind: "camera",
          en: "Document visible changes",
          "es-ES": "Fotografía cambios visibles"
        }
      ],
      [
        {
          kind: "chart",
          en: "Review several readings",
          "es-ES": "Repasa varias mediciones"
        },
        {
          kind: "clipboard",
          en: "Note a pattern worth checking",
          "es-ES": "Apunta cambios que merezcan revisión"
        }
      ],
      [
        {
          kind: "equipmentLabel",
          en: "Check model notices",
          "es-ES": "Consulta los avisos del modelo"
        },
        {
          kind: "calendar",
          en: "Record service dates",
          "es-ES": "Anota las fechas de mantenimiento"
        }
      ],
      [
        {
          kind: "review",
          en: "Review what changed",
          "es-ES": "Repasa qué ha cambiado"
        },
        {
          kind: "calendar",
          en: "Update next month’s plan",
          "es-ES": "Actualiza el plan del próximo mes"
        }
      ]
    ]
  },
  {
    id: "L50",
    chapterId: "C11",
    title: {
      en: "Care for Your Pool Surface",
      "es-ES": "Cuida la superficie"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Surfaces are different",
          body: "Plaster, vinyl, and fiberglass need different care."
        },
        {
          index: 1,
          title: "Brush the right way",
          body: "A rough brush can scratch some surfaces."
        },
        {
          index: 2,
          title: "Watch for scale",
          body: "White crust is a clue that water needs a closer look."
        },
        {
          index: 3,
          title: "Avoid quick fixes",
          body: "Test water before using stain or scale products."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cada material es distinto",
          body: "El yeso, el vinilo y la fibra de vidrio necesitan cuidados diferentes."
        },
        {
          index: 1,
          title: "Cepilla bien",
          body: "Un cepillo duro puede rayar algunas superficies."
        },
        {
          index: 2,
          title: "Vigila la cal",
          body: "La costra blanca indica que hay que revisar el agua."
        },
        {
          index: 3,
          title: "No busques arreglos rápidos",
          body: "Mide antes de usar productos contra manchas o cal."
        }
      ]
    },
    description: {
      en: "Match your brush and care routine to the pool finish and notice early signs of scale or damage.",
      "es-ES": "Adapta el cepillo y el mantenimiento al revestimiento y detecta las primeras señales de cal o deterioro."
    },
    illustrations: [
      [
        {
          kind: "surface",
          en: "Different pool finishes",
          "es-ES": "Distintos revestimientos"
        }
      ],
      [
        {
          kind: "surface",
          en: "Identify your finish",
          "es-ES": "Identifica el revestimiento"
        },
        {
          kind: "brush",
          en: "Choose a compatible brush",
          "es-ES": "Elige un cepillo compatible"
        }
      ],
      [
        {
          kind: "scale",
          en: "Look for crust along the waterline",
          "es-ES": "Busca depósitos duros en la línea de agua"
        },
        {
          kind: "testPair",
          en: "Check water readings",
          "es-ES": "Comprueba los valores"
        }
      ],
      [
        {
          kind: "stains",
          en: "Identify the mark first",
          "es-ES": "Identifica primero la marca"
        },
        {
          kind: "book",
          en: "Check the finish care guide",
          "es-ES": "Consulta la guía del revestimiento"
        }
      ]
    ]
  },
  {
    id: "L51",
    chapterId: "C11",
    title: {
      en: "Is My Pool Losing Water?",
      "es-ES": "¿Pierde agua tu piscina?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Some loss is normal",
          body: "Heat and wind can cause water to evaporate."
        },
        {
          index: 1,
          title: "A fast drop is a clue",
          body: "A big change may mean a leak."
        },
        {
          index: 2,
          title: "Use a simple water check",
          body: "Compare water levels safely from the deck."
        },
        {
          index: 3,
          title: "Get leak help",
          body: "A pro can test pipes and hidden parts."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "A veces es normal",
          body: "El calor y el viento pueden evaporar agua."
        },
        {
          index: 1,
          title: "Una bajada rápida da pistas",
          body: "Un cambio grande puede indicar una fuga."
        },
        {
          index: 2,
          title: "Haz una prueba sencilla",
          body: "Compara el nivel del agua desde el borde, sin riesgos."
        },
        {
          index: 3,
          title: "Pide ayuda para fugas",
          body: "Un profesional puede revisar tubos y zonas ocultas."
        }
      ]
    },
    description: {
      en: "Learn how to track a falling waterline and when it’s worth asking a technician to check for a leak.",
      "es-ES": "Aprende a seguir la bajada del nivel del agua y cuándo merece la pena pedir una revisión por posibles fugas."
    },
    illustrations: [
      [
        {
          kind: "sun",
          en: "Water can evaporate",
          "es-ES": "El agua puede evaporarse"
        },
        {
          kind: "skimmer",
          en: "Track your usual level",
          "es-ES": "Registra el nivel habitual"
        }
      ],
      [
        {
          kind: "skimmerLow",
          en: "Watch for an unusually fast drop",
          "es-ES": "Vigila una bajada más rápida de lo normal"
        },
        {
          kind: "clipboard",
          en: "Record how quickly it changes",
          "es-ES": "Anota lo rápido que cambia"
        }
      ],
      [
        {
          kind: "bucket",
          en: "Compare marked water levels",
          "es-ES": "Compara los niveles marcados"
        },
        {
          kind: "clock",
          en: "Compare over the same period",
          "es-ES": "Compara durante el mismo periodo"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Share notes on water loss",
          "es-ES": "Comparte tus notas sobre la pérdida de agua"
        },
        {
          kind: "phone",
          en: "Request a leak check",
          "es-ES": "Pide una revisión de fugas"
        }
      ]
    ]
  },
  {
    id: "L52",
    chapterId: "C11",
    title: {
      en: "Spend Less on Pool Care",
      "es-ES": "Gasta menos en la piscina"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Test first",
          body: "Buying the wrong chemical wastes money."
        },
        {
          index: 1,
          title: "Catch trouble early",
          body: "A small cleaning job may stop a bigger issue."
        },
        {
          index: 2,
          title: "Watch the pump",
          body: "A good schedule can help manage power use."
        },
        {
          index: 3,
          title: "Keep records",
          body: "Notes help you spot repeated costs."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Primero mide",
          body: "Comprar el producto equivocado cuesta dinero."
        },
        {
          index: 1,
          title: "Soluciona lo pequeño",
          body: "Limpiar a tiempo puede evitar problemas mayores."
        },
        {
          index: 2,
          title: "Vigila la bomba",
          body: "Un buen horario puede ayudar con el gasto de luz."
        },
        {
          index: 3,
          title: "Guarda datos",
          body: "Las notas ayudan a ver gastos que se repiten."
        }
      ]
    },
    description: {
      en: "Use tests and simple maintenance records to avoid unnecessary products and catch problems early.",
      "es-ES": "Usa los análisis y un registro sencillo para evitar productos innecesarios y detectar problemas pronto."
    },
    illustrations: [
      [
        {
          kind: "testPair",
          en: "Confirm the reading first",
          "es-ES": "Confirma primero el valor"
        },
        {
          kind: "bottle",
          en: "Buy only what the water needs",
          "es-ES": "Compra solo lo que necesita el agua"
        }
      ],
      [
        {
          kind: "haze",
          en: "Notice a small change early",
          "es-ES": "Detecta pronto un cambio pequeño"
        },
        {
          kind: "review",
          en: "Investigate before it gets worse",
          "es-ES": "Revísalo antes de que empeore"
        }
      ],
      [
        {
          kind: "pump",
          en: "Check the pump’s operating schedule",
          "es-ES": "Revisa el horario de la bomba"
        },
        {
          kind: "calendar",
          en: "Adjust using equipment guidance",
          "es-ES": "Ajústalo según el manual"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Keep a care log",
          "es-ES": "Lleva un registro de mantenimiento"
        },
        {
          kind: "chart",
          en: "Compare results over time",
          "es-ES": "Compara resultados con el tiempo"
        }
      ]
    ]
  },
  {
    id: "L53",
    chapterId: "C11",
    title: {
      en: "DIY or Call a Pro?",
      "es-ES": "¿Lo hago yo o llamo?"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Simple tasks",
          body: "Skimming and taking readings are good starter jobs."
        },
        {
          index: 1,
          title: "Know the risks",
          body: "Pressure, gas, and power work need trained help."
        },
        {
          index: 2,
          title: "Ask clear questions",
          body: "Tell a pro what changed and share your test history."
        },
        {
          index: 3,
          title: "Choose a good pro",
          body: "Ask what they checked, fixed, and want you to watch."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Tareas sencillas",
          body: "Recoger hojas y medir el agua son buenos primeros pasos."
        },
        {
          index: 1,
          title: "Conoce los riesgos",
          body: "La presión, el gas y la electricidad necesitan gente formada."
        },
        {
          index: 2,
          title: "Haz preguntas claras",
          body: "Cuenta qué cambió y comparte tus pruebas con el profesional."
        },
        {
          index: 3,
          title: "Elige a alguien de confianza",
          body: "Pregunta qué revisó, qué arregló y qué debes vigilar."
        }
      ]
    },
    description: {
      en: "Separate simple tasks you can do from repairs that call for a trained pool technician.",
      "es-ES": "Distingue las tareas sencillas que puedes hacer de las reparaciones que requieren un técnico de piscinas."
    },
    illustrations: [
      [
        {
          kind: "net",
          en: "Skim or brush",
          "es-ES": "Retira hojas o cepilla"
        },
        {
          kind: "testPair",
          en: "Take a water test",
          "es-ES": "Analiza el agua"
        }
      ],
      [
        {
          kind: "lock",
          en: "Leave electrical and pressure repairs to a pro",
          "es-ES": "Deja los trabajos eléctricos y a presión a un técnico"
        }
      ],
      [
        {
          kind: "camera",
          en: "Show the problem",
          "es-ES": "Enseña el problema"
        },
        {
          kind: "clipboard",
          en: "Share readings and timing",
          "es-ES": "Comparte los valores y cuándo empezó"
        }
      ],
      [
        {
          kind: "phone",
          en: "Call a qualified technician",
          "es-ES": "Llama a un técnico cualificado"
        },
        {
          kind: "book",
          en: "Ask about their plan and scope",
          "es-ES": "Pregunta por el trabajo que hará"
        }
      ]
    ]
  },
  {
    id: "L54",
    chapterId: "C12",
    title: {
      en: "Know Your Pool Size",
      "es-ES": "Conoce el tamaño de tu piscina"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Volume means water amount",
          body: "It tells how much water your pool holds."
        },
        {
          index: 1,
          title: "Shape changes the math",
          body: "Long, round, and freeform pools are not the same."
        },
        {
          index: 2,
          title: "Depth matters",
          body: "A deep end adds more water than a shallow end."
        },
        {
          index: 3,
          title: "Check your estimate",
          body: "Use your pool profile and ask a pro if unsure."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "El volumen es el agua total",
          body: "Indica cuánta agua cabe en tu piscina."
        },
        {
          index: 1,
          title: "La forma cambia el cálculo",
          body: "Una piscina larga, redonda o irregular no se mide igual."
        },
        {
          index: 2,
          title: "La profundidad importa",
          body: "La zona honda tiene más agua que la poco profunda."
        },
        {
          index: 3,
          title: "Revisa tu cálculo",
          body: "Mira tu perfil de piscina y pregunta si no estás seguro."
        }
      ]
    },
    description: {
      en: "Find out how pool shape and depth affect volume so you can look up the right amount of water.",
      "es-ES": "Descubre cómo la forma y la profundidad afectan al volumen para saber cuánta agua cabe en tu piscina."
    },
    illustrations: [
      [
        {
          kind: "measure",
          en: "Pool volume means water capacity",
          "es-ES": "El volumen indica cuánta agua cabe"
        }
      ],
      [
        {
          kind: "shapes",
          en: "Different shapes need different measurements",
          "es-ES": "Cada forma requiere medidas distintas"
        }
      ],
      [
        {
          kind: "depth",
          en: "Shallow end and deep end",
          "es-ES": "Zona poco profunda y zona honda"
        }
      ],
      [
        {
          kind: "measure",
          en: "Check the dimensions",
          "es-ES": "Comprueba las medidas"
        },
        {
          kind: "book",
          en: "Use builder records if available",
          "es-ES": "Usa los datos del constructor si los tienes"
        }
      ]
    ]
  },
  {
    id: "L55",
    chapterId: "C12",
    title: {
      en: "Read a Product Label",
      "es-ES": "Lee una etiqueta de producto"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Know the active ingredient",
          body: "Similar names can hide different products."
        },
        {
          index: 1,
          title: "Check the pool type",
          body: "A product may not suit every sanitizer or surface."
        },
        {
          index: 2,
          title: "Follow the dose rules",
          body: "Product strength and pool size change the amount."
        },
        {
          index: 3,
          title: "Check swim and mix rules",
          body: "Never ignore the label's safety steps."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Busca el ingrediente activo",
          body: "Nombres parecidos pueden ser productos distintos."
        },
        {
          index: 1,
          title: "Revisa el tipo de piscina",
          body: "Un producto puede no servir para cada desinfectante o superficie."
        },
        {
          index: 2,
          title: "Sigue las normas de cantidad",
          body: "La potencia y el tamaño de piscina cambian la dosis."
        },
        {
          index: 3,
          title: "Mira las normas de baño y mezcla",
          body: "No ignores los avisos de seguridad de la etiqueta."
        }
      ]
    },
    description: {
      en: "Find the ingredient, intended pool type, dose directions, and wait time on a pool chemical label.",
      "es-ES": "Localiza en la etiqueta el ingrediente, el tipo de piscina, la dosis y el plazo de espera."
    },
    illustrations: [
      [
        {
          kind: "equipmentLabel",
          en: "Find the active ingredient",
          "es-ES": "Busca el ingrediente activo"
        }
      ],
      [
        {
          kind: "book",
          en: "Check the pools the product is made for",
          "es-ES": "Comprueba para qué piscinas sirve el producto"
        }
      ],
      [
        {
          kind: "measure",
          en: "Know your pool volume",
          "es-ES": "Conoce el volumen de tu piscina"
        },
        {
          kind: "book",
          en: "Follow the product’s dose directions",
          "es-ES": "Sigue las instrucciones de dosificación"
        }
      ],
      [
        {
          kind: "clock",
          en: "Look for the re-entry wait",
          "es-ES": "Busca el plazo antes del baño"
        },
        {
          kind: "lock",
          en: "Check chemical handling rules",
          "es-ES": "Consulta las normas para manipular el producto"
        }
      ]
    ]
  },
  {
    id: "L56",
    chapterId: "C12",
    title: {
      en: "Use Your Test History",
      "es-ES": "Usa tu historial de pruebas"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Look for patterns",
          body: "Does chlorine drop fast after busy days?"
        },
        {
          index: 1,
          title: "Compare weeks",
          body: "Water may act differently after storms or hot spells."
        },
        {
          index: 2,
          title: "Change one thing",
          body: "One clear step is easier to check than many at once."
        },
        {
          index: 3,
          title: "Review results",
          body: "Your next test tells you if the plan helped."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Busca patrones",
          body: "¿Baja el cloro rápido tras días con mucha gente?"
        },
        {
          index: 1,
          title: "Compara semanas",
          body: "El agua puede cambiar tras tormentas o días muy calurosos."
        },
        {
          index: 2,
          title: "Cambia una sola cosa",
          body: "Un paso claro es más fácil de comprobar."
        },
        {
          index: 3,
          title: "Mira los resultados",
          body: "La siguiente prueba te dirá si el plan ayudó."
        }
      ]
    },
    description: {
      en: "Compare readings over time to see what is changing and whether your last adjustment helped.",
      "es-ES": "Compara los valores con el tiempo para ver qué está cambiando y si el último ajuste ha servido."
    },
    illustrations: [
      [
        {
          kind: "chart",
          en: "Look for repeated shifts",
          "es-ES": "Busca cambios que se repiten"
        }
      ],
      [
        {
          kind: "chart",
          en: "Compare the readings",
          "es-ES": "Compara los valores"
        },
        {
          kind: "calendar",
          en: "Put the weeks in order",
          "es-ES": "Ordena las semanas"
        }
      ],
      [
        {
          kind: "clipboard",
          en: "Record one adjustment",
          "es-ES": "Anota un solo ajuste"
        },
        {
          kind: "repeat",
          en: "Retest after it",
          "es-ES": "Vuelve a medir después"
        }
      ],
      [
        {
          kind: "chart",
          en: "Check the trend after the change",
          "es-ES": "Revisa la tendencia tras el cambio"
        },
        {
          kind: "review",
          en: "Decide from the new measurements",
          "es-ES": "Decide según las mediciones nuevas"
        }
      ]
    ]
  },
  {
    id: "L57",
    chapterId: "C12",
    title: {
      en: "Advanced Test Numbers",
      "es-ES": "Resultados más avanzados"
    },
    cards: {
      en: [
        {
          index: 0,
          title: "Combined chlorine",
          body: "This helps explain the difference from total chlorine."
        },
        {
          index: 1,
          title: "Metals",
          body: "Iron and copper may affect water color or cause stains."
        },
        {
          index: 2,
          title: "Phosphates",
          body: "This number alone does not show if water is safe to swim."
        },
        {
          index: 3,
          title: "Total dissolved solids",
          body: "This is extra context, not a swim safety test."
        }
      ],
      "es-ES": [
        {
          index: 0,
          title: "Cloro combinado",
          body: "Ayuda a entender la diferencia con el cloro total."
        },
        {
          index: 1,
          title: "Metales",
          body: "El hierro y el cobre pueden cambiar el color o dejar manchas."
        },
        {
          index: 2,
          title: "Fosfatos",
          body: "Este valor por sí solo no dice si el agua es segura para bañarse."
        },
        {
          index: 3,
          title: "Sólidos disueltos",
          body: "Dan más información, pero no miden la seguridad del baño."
        }
      ]
    },
    description: {
      en: "Learn when extra tests for combined chlorine, metals, phosphates, or dissolved solids can help explain a problem.",
      "es-ES": "Aprende cuándo medir además cloro combinado, metales, fosfatos o sólidos disueltos puede ayudar a explicar un problema."
    },
    illustrations: [
      [
        {
          kind: "testTc",
          en: "Total chlorine",
          "es-ES": "Cloro total"
        },
        {
          kind: "testCl",
          en: "Subtract free chlorine",
          "es-ES": "Resta el cloro libre"
        },
        {
          kind: "testCc",
          en: "Combined chlorine",
          "es-ES": "Cloro combinado"
        }
      ],
      [
        {
          kind: "brownSpot",
          en: "Staining can be a clue",
          "es-ES": "Las manchas pueden ser una pista"
        },
        {
          kind: "testMetal",
          en: "A test can check for metals",
          "es-ES": "Un análisis puede comprobar si hay metales"
        }
      ],
      [
        {
          kind: "testPo",
          en: "Phosphate test",
          "es-ES": "Análisis de fosfatos"
        },
        {
          kind: "greenSpot",
          en: "Consider other causes of algae too",
          "es-ES": "Considera también otras causas de algas"
        }
      ],
      [
        {
          kind: "testTds",
          en: "Dissolved solids test",
          "es-ES": "Análisis de sólidos disueltos"
        },
        {
          kind: "testPair",
          en: "Still check chlorine and pH",
          "es-ES": "Comprueba también cloro y pH"
        }
      ]
    ]
  }
];
