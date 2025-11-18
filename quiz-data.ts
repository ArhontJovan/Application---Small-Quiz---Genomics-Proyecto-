export interface Question {
  text: string;
  answers: string[];
  correctAnswerIndex: number;
  explanation: string; // Now required for all questions
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface QuizState {
  currentQuestion: number;
  score: number;
  answers: Array<{ questionIndex: number; selectedIndex: number; isCorrect: boolean }>;
  completed: boolean;
  showFeedback: boolean;
}

export const quizData: Quiz[] = [
  {
    id: 'metabolites',
    title: 'Metabolitos Microbianos',
    description: 'Domina los metabolitos clave producidos por la microbiota intestinal',
    questions: [
      {
        text: '¿Cuál es el porcentaje de serotonina que se produce en el intestino y no en el cerebro?',
        answers: ['30-40%', '60-70%', '90-95%', '10-15%'],
        correctAnswerIndex: 2,
        explanation: 'Aproximadamente el 90-95% de la serotonina corporal se produce en el intestino mediante enterocitos, modulada por bacterias como Bifidobacterium y Lactobacillus. El 5-10% restante se produce en el cerebro.',
      },
      {
        text: 'Los AGCC (ácidos grasos de cadena corta) cruciales son:',
        answers: [
          'Palmitato, Esteárico, Oleico',
          'Acetato, Propionato, Butirato',
          'Linoleico, Araquidónico, Docosahexaenoico',
          'Acético, Láctico, Cítrico',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los tres AGCC principales son acetato, propionato y butirato. Estos modulan la microglía, interactúan con receptores GPR41/43, aumentan BDNF y regulan la integridad de la barrera intestinal.',
      },
      {
        text: 'El GABA producido por Lactobacillus y Bifidobacterium actúa principalmente como:',
        answers: ['Estimulante del SNC', 'Ansiolítico (reductor de ansiedad)', 'Neurotóxico', 'Estimulante periférico'],
        correctAnswerIndex: 1,
        explanation: 'El GABA microbiano tiene efectos ansiolíticos, contribuyendo a la regulación de la ansiedad. Aunque la mayoría no cruza la barrera hematoencefálica, modula señales inmunes y vagales.',
      },
      {
        text: '¿Cuáles son las tres rutas metabólicas principales del triptófano influenciadas por la microbiota?',
        answers: [
          'β-oxidación, gluconeogénesis, lipogénesis',
          'Serotonina, vía de la quinurenina, indoles',
          'GABA, dopamina, acetilcolina',
          'Ácidos biliares, colina, fenoles',
        ],
        correctAnswerIndex: 1,
        explanation: 'El triptófano sigue tres rutas: 1) Serotonina para regulación del ánimo, 2) Vía de la quinurenina para neuroinflamación, 3) Indoles para modular AhR y plasticidad neuronal.',
      },
      {
        text: 'Los ácidos biliares secundarios se generan mediante:',
        answers: [
          'Síntesis directa en el hígado',
          '7α-deshidroxilación microbiana de ácidos primarios',
          'Glucuronidación en el intestino',
          'Degradación de colesterol bacteriano',
        ],
        correctAnswerIndex: 1,
        explanation: 'La microbiota transforma ácidos biliares primarios (producidos por el hígado) en secundarios mediante 7α-deshidroxilación. Estos modulan FXR/TGR5, influyendo en inflamación y función neuroendocrina.',
      },
      {
        text: 'Los indoles derivados del triptófano actúan principalmente en:',
        answers: ['Receptores TGR5', 'Receptores AhR (aril-hidrocarburos)', 'Receptores GPR43', 'Receptores GABA'],
        correctAnswerIndex: 1,
        explanation: 'Los indoles son ligandos del receptor AhR, que modula inflamación intestinal y plasticidad neuronal. Este es un mecanismo clave en el eje intestino-cerebro.',
      },
      {
        text: 'La transformación de triptófano en la vía de la quinurenina está vinculada a:',
        answers: ['Aumento de serotonina disponible', 'Neuroinflamación y neurodegeneración', 'Producción de GABA', 'Síntesis de ácidos biliares'],
        correctAnswerIndex: 1,
        explanation: 'La ruta de la quinurenina es proinflamatoria. En disbiosis, se favorece esta ruta sobre serotonina, reduciendo disponibilidad de este neurotransmisor clave para el ánimo.',
      },
      {
        text: 'El BDNF es:',
        answers: [
          'Un ácido graso de cadena media',
          'Una proteína que promueve supervivencia, crecimiento y funcionamiento neuronal',
          'Un metabolito del triptófano',
          'Un receptor intestinal para AGCC',
        ],
        correctAnswerIndex: 1,
        explanation: 'BDNF (factor neurotrófico derivado del cerebro) es una proteína crucial. Los AGCC aumentan su expresión, mejorando neuroplasticidad y neurogénesis.',
      },
      {
        text: 'Los metabolitos de colina (TMA/TMAO) están principalmente asociados a:',
        answers: [
          'Producción de neurotransmisores',
          'Inflamación sistémica y riesgo neurodegenerativo',
          'Síntesis de ácidos biliares',
          'Producción de GABA',
        ],
        correctAnswerIndex: 1,
        explanation: 'TMA (trimetilamina) y su metabolito TMAO participan en inflamación sistémica y disfunción cerebrovasculary, aumentando riesgo de neurodegeneración.',
      },
      {
        text: 'Los fenoles y p-cresol provienen de la degradación de:',
        answers: ['Triptófano', 'Tirosina y fenilalanina', 'Ácidos biliares', 'Ácidos grasos de cadena corta'],
        correctAnswerIndex: 1,
        explanation: 'Fenoles y p-cresol se generan de tirosina y fenilalanina. En exceso, alteran neurotransmisión y función de barrera intestinal, estudiándose en autismo y deterioro cognitivo.',
      },
    ],
  },
  {
    id: 'neuroaxis',
    title: 'Eje Intestino-Cerebro',
    description: 'Comprende los mecanismos de comunicación microbiota-SNC',
    questions: [
      {
        text: '¿Cuáles son las tres rutas principales de comunicación del eje intestino-cerebro?',
        answers: [
          'Eléctrica, térmica, luminosa',
          'Endocrina, inmunológica, neuronal (vago)',
          'Bucal, esofágica, gástrica',
          'Hepatoportal, sistémica, renal',
        ],
        correctAnswerIndex: 1,
        explanation: 'El eje utiliza: 1) Vía endocrina: hormonas y metabolitos en sangre, 2) Vía inmunológica: citocinas e inflamación, 3) Vía neuronal: principalmente nervio vago.',
      },
      {
        text: '¿Qué receptores interactúan directamente con AGCC como butirato y propionato?',
        answers: ['TLR4 y TLR5', 'GPR41 y GPR43', 'FXR y TGR5', 'AhR y RXR'],
        correctAnswerIndex: 1,
        explanation: 'Los AGCC son ligandos de GPR41/43 (receptores de proteasas activadas por G). Estos receptores permiten que los AGCC crucen la barrera hematoencefálica e influyan en el SNC.',
      },
      {
        text: 'La microglía es principalmente modulada por:',
        answers: [
          'Neurotransmisores bacterianos directos',
          'Ácidos grasos de cadena corta y su efecto antiinflamatorio',
          'Ácidos biliares primarios',
          'Derivados del p-cresol',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los AGCC reducen actividad inflamatoria de la microglía, disminuyendo neuroinflamación. Este es un mecanismo central del eje intestino-cerebro.',
      },
      {
        text: 'Los indoles actúan en el eje intestino-cerebro principalmente mediante:',
        answers: [
          'Inhibición de permeabilidad intestinal',
          'Activación de receptores AhR que modulan inflamación y plasticidad neuronal',
          'Síntesis directa de serotonina',
          'Bloqueo de la vía de la quinurenina',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los indoles (derivados microbianos del triptófano) actúan como ligandos de AhR, un receptor clave que mantiene barrera intestinal y modula respuesta inmune.',
      },
      {
        text: 'Se investiga ácidos biliares secundarios en depresión y Alzheimer porque:',
        answers: [
          'Reducen absorción de triptófano',
          'Modulan receptores FXR/TGR5 influyendo en inflamación sistémica y función neuroendocrina',
          'Inhiben producción de GABA',
          'Aumentan permeabilidad de la barrera hematoencefálica',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los ácidos biliares secundarios son ligandos de FXR y TGR5. Su disminución en disbiosis contribuye a neuroinflamación y degeneración neuronal.',
      },
      {
        text: '¿Cómo influye el nervio vago en el eje intestino-cerebro?',
        answers: [
          'Solo transmite información sensorial sin control',
          'Modula respuesta al estrés, ansiedad y conducta emocional basado en señales microbianas',
          'Sintetiza neurotransmisores',
          'Produce AGCC',
        ],
        correctAnswerIndex: 1,
        explanation: 'El nervio vago es "aferente" (desde intestino a cerebro) y permite que la microbiota comunique información que modula estrés, ansiedad y emoción.',
      },
      {
        text: '¿Qué es el "intestino permeable" y cómo se vincula a la disbiosis?',
        answers: [
          'Un estado donde el intestino absorbe más nutrientes',
          'Aumento anormal de permeabilidad intestinal facilitando paso de endotoxinas y lipopolisacárido (LPS)',
          'Reducción de bacterias beneficiosas',
          'Aumento de ácido clorhídrico gástrico',
        ],
        correctAnswerIndex: 1,
        explanation: 'En disbiosis, se reduce producción de AGCC y péptidos con efectos de barrera, aumentando permeabilidad. Esto permite paso de LPS, generando inflamación sistémica.',
      },
      {
        text: 'El lipopolisacárido (LPS) activado en disbiosis causa:',
        answers: [
          'Reducción de BDNF',
          'Inflamación crónica de bajo grado vinculada a depresión, ansiedad y deterioro cognitivo',
          'Aumento de producción de serotonina',
          'Fortalecimiento de la barrera intestinal',
        ],
        correctAnswerIndex: 1,
        explanation: 'El LPS activa receptores TLR4, desencadenando cascadas proinflamatorias asociadas a depresión, anhedonia, ansiedad y deterioro cognitivo.',
      },
      {
        text: '¿Qué son los péptidos bioactivos microbianos?',
        answers: [
          'Proteínas de defensa bacteriana',
          'Secretomas bacterianos que modulan función vagal y plasticidad sináptica',
          'Componentes de la pared celular',
          'Enzimas digestivas microbianas',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los secretomas bacterianos contienen péptidos que pueden atravesar barreras e influir directamente en función neuronal y plasticidad sináptica.',
      },
      {
        text: 'Bifidobacterium y Faecalibacterium son cruciales en el eje porque:',
        answers: [
          'Son las más abundantes en todas las personas',
          'Producen AGCC, GABA, triptófano modulador y mantienen barrera intestinal e integridad microbiana',
          'Sintetizan todos los neurotransmisores',
          'Eliminan todos los metabolitos tóxicos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Estas bacterias son productoras netas de AGCC (especialmente butirato) y modulan el eje. Su reducción en disbiosis es marcadora de deterioro en trastornos psiquiátricos.',
      },
    ],
  },
  {
    id: 'depression-anxiety',
    title: 'Disbiosis y Trastornos del Ánimo',
    description: 'Explora la relación entre microbiota y salud mental',
    questions: [
      {
        text: '¿Cuál es el papel de la producción de neurotransmisores por la microbiota en la depresión?',
        answers: [
          'No tienen ningún papel relevante',
          'La disbiosis reduce serotonina, GABA y dopamina, afectando regulación del ánimo, motivación y ansiedad',
          'Causa aumento excesivo de neurotransmisores',
          'Solo afecta síntomas gastrointestinales',
        ],
        correctAnswerIndex: 1,
        explanation: 'La microbiota sana produce ~90% de serotonina y GABA. La disbiosis reduce estos, predisponiendo a depresión, ansiedad y desmotivación.',
      },
      {
        text: '¿Cómo los AGCC reducen inflamación asociada a depresión?',
        answers: [
          'Aumentando permeabilidad intestinal',
          'Inhibiendo la microglía, reduciendo citocinas proinflamatorias y mejorando neuroplasticidad',
          'Bloqueando síntesis de serotonina',
          'Aumentando producción de LPS',
        ],
        correctAnswerIndex: 1,
        explanation: 'AGCC inhiben microglía activada, reducen TNF-α, IL-6 e IL-1β. Baja concentración de AGCC en disbiosis perpetúa inflamación crónica de bajo grado.',
      },
      {
        text: 'La "anhedonia" (pérdida de placer) puede vincularse a disbiosis por:',
        answers: [
          'Mayor producción de dopamina',
          'Inflamación sistémica reducida',
          'Reducción de dopamina, BDNF y metabolitos proplaticidad',
          'Aumento de GABA',
        ],
        correctAnswerIndex: 2,
        explanation: 'Disbiosis reduce dopamina (motivación) y BDNF (plasticidad). La inflamación crónica también impacta circuitos de recompensa mesocorticolímbicos.',
      },
      {
        text: '¿Qué sucede en la "vía de la quinurenina" en personas con ansiedad o depresión?',
        answers: [
          'Se reduce completamente',
          'Se favorece sobre la ruta de serotonina, reduciendo disponibilidad de 5-HT y generando metabolitos neuroinflamatorios (quinurenina)',
          'Aumenta producción de serotonina',
          'No tiene relación con trastornos del ánimo',
        ],
        correctAnswerIndex: 1,
        explanation: 'En disbiosis, el triptófano se desvía hacia quinurenina (proinflamatoria) en lugar de serotonina. La quinurenina misma es neurotóxica a altas concentraciones.',
      },
      {
        text: '¿Cuáles son los hallazgos microbianos comunes en depresión y ansiedad?',
        answers: [
          'Mayor diversidad microbiana',
          'Reducción de Faecalibacterium y Bifidobacterium, aumento de bacterias proinflamatorias, cambios en metabolitos fecales',
          'Mayor abundancia de Lactobacillus',
          'Ausencia total de Clostridium',
        ],
        correctAnswerIndex: 1,
        explanation: 'Personas con depresión/ansiedad presentan microbiota menos diversa, déficit de productores de AGCC y GABA, e incremento de patobiontes proinflamatorias.',
      },
      {
        text: '¿En qué trastornos neuropsiquiátricos se ha documentado relación con disbiosis?',
        answers: [
          'Solo en depresión',
          'Depresión mayor, ansiedad generalizada, estrés crónico, TEA, SII con comorbilidad ansioso-depresiva',
          'Solo en esquizofrenia',
          'Únicamente en insomnio',
        ],
        correctAnswerIndex: 1,
        explanation: 'La evidencia es sólida en depresión, ansiedad, estrés crónico, trastornos del espectro autista (TEA) y síndrome de intestino irritable con componente ansioso-depresivo.',
      },
      {
        text: '¿Cómo afecta el estrés crónico a la composición microbiana?',
        answers: [
          'Aumenta la diversidad microbiana',
          'Aumenta cortisol (eje HPA), reduciendo bacterias beneficiosas y selectivamente favoreciendo patobiontes',
          'No tiene efecto sobre la microbiota',
          'Aumenta todos los AGCC',
        ],
        correctAnswerIndex: 1,
        explanation: 'El estrés eleva cortisol, alterando microbiota de forma que perpetúa disbiosis y, paradójicamente, aumenta ansiedad (retroalimentación negativa).',
      },
      {
        text: '¿Cuál es la relación entre permeabilidad intestinal ("leaky gut") e inflamación neuropsiquiátrica?',
        answers: [
          'No existe relación',
          'El intestino permeable permite paso de LPS y bacterias, activando TLR4 y causando neuroinflamación asociada a depresión/ansiedad',
          'Solo afecta absorción de vitaminas',
          'Aumenta disponibilidad de serotonina',
        ],
        correctAnswerIndex: 1,
        explanation: '"Leaky gut" facilita translocación de LPS, lipopolisacárido que cruza barrera hematoencefálica activando microglía e iniciando cascada inflamatoria cerebrales.',
      },
      {
        text: '¿Por qué la relación disbiosis-depresión no es "causal única"?',
        answers: [
          'Porque la microbiota no influye en absoluto',
          'Porque es multifactorial: genética, estrés, dieta, toxinas y microbiota interactúan',
          'Porque solo la genética determina depresión',
          'Porque el estrés nunca afecta la microbiota',
        ],
        correctAnswerIndex: 1,
        explanation: 'La relación es bidireccional: disbiosis → neuroinflamación → depresión, pero depresión/estrés → alteración microbiota → mayor disbiosis (ciclo vicioso).',
      },
      {
        text: '¿Cuál sería el perfil metabólico óptimo en alguien sin trastornos neuropsiquiátricos?',
        answers: [
          'Bajo AGCC, bajo GABA, alta quinurenina',
          'Alto AGCC, alto GABA, alto triptófano disponible, bajo LPS, alta serotonina, equilibrio de metabolitos',
          'Alto p-cresol, alta TMA',
          'Ausencia completa de metabolitos microbianos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Un eje intestino-cerebro saludable requiere producción robusta de AGCC, neurotransmisores, modulación de neuroinflamación y bajo paso de endotoxinas.',
      },
    ],
  },
  {
    id: 'techniques',
    title: 'Técnicas Analíticas en Metabolómica',
    description: 'Domina métodos de análisis y determinación de metabolitos',
    questions: [
      {
        text: '¿Qué diferencia hay entre análisis dirigido y no dirigido?',
        answers: [
          'El dirigido es más caro; el no dirigido es más barato',
          'Dirigido: mide set específico de metabolitos con precisión. No dirigido: identifica máximo de biomoléculas para perfil global y hallazgos inesperados',
          'No hay diferencia significativa',
          'El no dirigido solo se usa en investigación animal',
        ],
        correctAnswerIndex: 1,
        explanation: 'Análisis dirigido = hipótesis específica (validación). Análisis no dirigido = exploración abierta (descubrimiento de biomarcadores nuevos).',
      },
      {
        text: '¿Para qué tipo de metabolitos es ideal GC-MS?',
        answers: [
          'Proteínas grandes y péptidos complejos',
          'Metabolitos volátiles, termolábiles o derivatizables como AGCC, alcoholes y aminas',
          'Anticuerpos y factores de coagulación',
          'Lípidos polares grandes',
        ],
        correctAnswerIndex: 1,
        explanation: 'GC-MS es estándar para AGCC volátiles (acetato, propionato, butirato). Requiere derivatización (sililo o acetilo) para mejorar ionización.',
      },
      {
        text: '¿Cuál es el mayor reto de GC-MS comparado con LC-MS?',
        answers: [
          'Es más sensible',
          'Requiere derivatización previa y puede perder metabolitos termolábiles o no volátiles',
          'No permite cuantificación',
          'Solo detecta compuestos inorgánicos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Derivatización añade paso preparativo. Además, metabolitos polares grandes y termolábiles pueden no ionizarse bien en GC-MS.',
      },
      {
        text: '¿Cuándo usarías LC-MS/MS en lugar de GC-MS?',
        answers: [
          'Solo para compuestos volátiles',
          'Para metabolitos polares/semipolares, medianos-grandes: ácidos biliares, poliaminas, nucleótidos, péptidos, lípidos',
          'Nunca; GC-MS es superior',
          'Solo para análisis no dirigidos',
        ],
        correctAnswerIndex: 1,
        explanation: 'LC-MS/MS separa compuestos por cromatografía líquida antes de ionización, permitiendo análisis de metabolitos más polares y de mayor peso molecular.',
      },
      {
        text: '¿Qué ventaja ofrece HRMS (espectrometría de masas de alta resolución)?',
        answers: [
          'Es más barata que GC-MS',
          'Permite identificar compuestos desconocidos mediante cálculo de masa exacta y proponer fórmulas moleculares',
          'Solo funciona con AGCC',
          'Reemplaza completamente RMN',
        ],
        correctAnswerIndex: 1,
        explanation: 'HRMS proporciona masa exacta (errores < 5 ppm), permitiendo calcular fórmula molecular y estructura aproximada sin patrón de referencia.',
      },
      {
        text: '¿Cuál es el papel de RMN en metabolómica?',
        answers: [
          'Reemplazar espectroscopia de masas',
          'Identificación estructural precisa, cuantificación no dirigida de perfiles metabolómicos sin derivatización',
          'Solo detectar AGCC',
          'Medir peso corporal de bacterias',
        ],
        correctAnswerIndex: 1,
        explanation: 'RMN provee estructura molecular exacta (número y tipo de átomos, conectividad). Menos sensible que MS pero proporciona cuantificación robusta.',
      },
      {
        text: '¿Qué es "derivatización" en análisis químico?',
        answers: [
          'Separar un compuesto por centrifugación',
          'Transformar compuesto A en derivado B modificando estructura para hacerlo compatible con detector analítico',
          'Medir pureza de muestra',
          'Eliminar interferencias',
        ],
        correctAnswerIndex: 1,
        explanation: 'Derivatización: R-COOH + metanol → R-COOCH3 (metilación). Mejora volatilidad, ionización o detectabilidad.',
      },
      {
        text: '¿Cuáles son los tipos de muestras usadas en metabolómica del eje intestino-cerebro?',
        answers: [
          'Solo sangre',
          'Heces (metabolitos locales), plasma/suero (sistémicos), orina (degradación), LCR (en clínica avanzada), cultivos bacterianos',
          'Solo orina',
          'Solo LCR',
        ],
        correctAnswerIndex: 1,
        explanation: 'Cada matriz refleja compartimiento diferente: heces = local intestinal; plasma = sistémica; LCR = SNC. Análisis multisitio mejora interpretación.',
      },
      {
        text: '¿Qué es la "extracción por solventes" en preparación de muestras?',
        answers: [
          'Diluir muestra en agua',
          'Utilizar solventes (metanol, acetonitrilo) para disolver y concentrar metabolitos de matriz biológica',
          'Calentar la muestra',
          'Agregar antibióticos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Solventes orgánicos disuelven metabolitos mientras proteínas precipitan. Permite enriquecer metabolitos antes de análisis.',
      },
      {
        text: '¿Cuál es la ventaja de los estudios "multi-omics"?',
        answers: [
          'Son más caros sin beneficio adicional',
          'Integran genómica, metagenómica, transcriptómica, metabolómica, proteómica para mapeo completo de vías causales',
          'Solo permiten describir, no explicar',
          'Son relevantes solo en investigación animal',
        ],
        correctAnswerIndex: 1,
        explanation: 'Multi-omics: "¿Quién hace qué, cuándo, usando qué recursos, con qué consecuencias?" Responde preguntas de causalidad integrada.',
      },
    ],
  },
  {
    id: 'clinical-applications',
    title: 'Aplicaciones Clínicas y Terapéuticas',
    description: 'Intervenciones y tratamientos basados en eje intestino-cerebro',
    questions: [
      {
        text: '¿Cuál es el mecanismo principal por el que los probióticos pueden mejorar síntomas de depresión?',
        answers: [
          'Aumentan absorción de glucosa',
          'Restauran producción de AGCC, serotonina y GABA, reducen LPS e inflamación sistémica',
          'Eliminan todas las bacterias patógenas',
          'Sintetizan directamente antidepresivos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Los probióticos (Bifidobacterium, Lactobacillus, Faecalibacterium) restauran funciones perdidas: AGCC, neurotransmisores y barrera intestinal.',
      },
      {
        text: '¿Qué son los "psicobióticos"?',
        answers: [
          'Bacterias resistentes a antibióticos',
          'Cepas microbianas que tienen efectos específicos sobre conducta, cognición o síntomas psiquiátricos en estudios clínicos',
          'Antibióticos para el SNC',
          'Medicamentos psiquiátricos tradicionales',
        ],
        correctAnswerIndex: 1,
        explanation: 'Psicobióticos: Lactobacillus helveticus, L. rhamnosus GG, Bifidobacterium longum han mostrado reducción de ansiedad en ensayos clínicos.',
      },
      {
        text: '¿Cuál es el objetivo de una dieta "probiótica" en depresión?',
        answers: [
          'Reducir completamente la microbiota',
          'Enriquecer bacterias productoras de AGCC/GABA, aumentar sustrato prebiótico, reducir patobiontes proinflamatorios',
          'Elevar el cortisol',
          'Aumentar permeabilidad intestinal',
        ],
        correctAnswerIndex: 1,
        explanation: 'Dieta rica en fibra, fermentados, polifenoles: sustrato para bacterias beneficiosas y ambiente hostil para patógenos.',
      },
      {
        text: '¿Qué son los "prebióticos"?',
        answers: [
          'Bacterias específicas',
          'Componentes no digeribles que selectivamente estimulan crecimiento de bacterias beneficiosas',
          'Medicamentos antibióticos',
          'Suplementos de serotonina',
        ],
        correctAnswerIndex: 1,
        explanation: 'Prebióticos: inulina, FOS, pectina. Proporcionan sustrato que Bifidobacterium y Faecalibacterium fermentan → producción de AGCC.',
      },
      {
        text: '¿Cómo la terapia de transferencia de microbiota fecal (FMT) impacta síntomas psiquiátricos?',
        answers: [
          'No tiene efecto',
          'Restaura diversidad microbiana, metabolitos productores y reduce disbiosis-driven neuroinflamación',
          'Aumenta síntomas de depresión',
          'Solo trata SII, no psiquiatría',
        ],
        correctAnswerIndex: 1,
        explanation: 'FMT transfiere "comunidad funcional completa" de donante saludable a recipiente disbiósico. Casos clínicos reportan mejora de ánimo.',
      },
      {
        text: '¿Cuál es el rol de los polifenoles (resveratrol, curcumina) en la salud mental?',
        answers: [
          'Solo benefician el corazón',
          'Reducen inflamación sistémica, actúan como prebióticos, atraviesan BHE reduciendo neuroinflamación',
          'Aumentan disbiosis',
          'Compiten con serotonina',
        ],
        correctAnswerIndex: 1,
        explanation: 'Polifenoles: modulan Nrf2 (antioxidante), alimentan bacterias beneficiosas, metabolitos de polifenoles cruzan BHE.',
      },
      {
        text: '¿Por qué el ejercicio físico mejora síntomas depresivos además de efectos cerebrales directos?',
        answers: [
          'No tiene relación con microbiota',
          'Modifica composición microbiana, aumenta bacterias AGCC-productoras, mejora permeabilidad intestinal',
          'Solo aumenta cortisol',
          'Reduce absorción de triptófano',
        ],
        correctAnswerIndex: 1,
        explanation: 'Ejercicio: ↑ Akkermansia, Bifidobacterium, Faecalibacterium; ↓ patobiontes. Efecto microbiota contribuye a beneficio psiquiátrico.',
      },
      {
        text: '¿Cuál es la evidencia actual sobre antibióticos de amplio espectro induciendo depresión?',
        answers: [
          'No existe evidencia',
          'Antibióticos destruyen microbiota productora de neurotransmisores, causando disbiosis y síntomas depresivos/ansiosos post-exposición',
          'Solo afectan infecciones urinarias',
          'Mejoran depresión',
        ],
        correctAnswerIndex: 1,
        explanation: 'Post-antibiótico, puede haber periodo de disbiosis (4-12 meses) con depresión, ansiedad. Recuperación microbiana es lenta.',
      },
      {
        text: '¿Cuál es el mecanismo por el que el sueño deficiente deteriora eje intestino-cerebro?',
        answers: [
          'El sueño no afecta microbiota',
          'Sueño deficiente → dysbiosis por alteración de ritmo circadiano microbiano, aumento cortisol, aumento permeabilidad intestinal',
          'Solo afecta memoria',
          'Aumenta AGCC',
        ],
        correctAnswerIndex: 1,
        explanation: 'Microbiota tiene ritmo circadiano. Sueño irregular desincroniza microbiota, reduce AGCC, aumenta LPS → inflamación sistémica y cerebral.',
      },
      {
        text: '¿Qué enfoque multimodalidad es más efectivo para depresión relacionada con disbiosis?',
        answers: [
          'Solo probióticos',
          'Combinado: dieta, ejercicio, psicoterapia, prebióticos, estrés-management, sueño adecuado, probióticos selectivos',
          'Solo medicación psiquiátrica',
          'Aislamiento social',
        ],
        correctAnswerIndex: 1,
        explanation: 'Enfoque integrado es superior: modula múltiples vías simultáneamente (microbiota, neuroinflamación, eje HPA, plasticidad neuronal).',
      },
    ],
  },
  {
    id: 'advanced-integration',
    title: 'Integración Avanzada: Omics y Futuro',
    description: 'Perspectivas futuras y análisis integrados en metabolómica',
    questions: [
      {
        text: '¿Qué significa "proteómica" en contexto del eje intestino-cerebro?',
        answers: [
          'Estudio de ADN bacteriano',
          'Análisis de proteínas: proteínas inflamatorias (citocinas), proteínas microbianas y proteínas cerebrales para entender cascadas causales',
          'Estudio de ARN mensajero',
          'Medición de metabolitos únicamente',
        ],
        correctAnswerIndex: 1,
        explanation: 'Proteómica: TNF-α, IL-6, LPS, tight junction proteins. Integrada con metabolómica revela vías completas de inflamación.',
      },
      {
        text: '¿Cuál es la ventaja de los estudios "multi-omics"?',
        answers: [
          'Son más caros sin beneficio adicional',
          'Integran genómica, metagenómica, transcriptómica, metabolómica, proteómica para mapeo completo de vías causales',
          'Solo permiten describir, no explicar',
          'Son relevantes solo en investigación animal',
        ],
        correctAnswerIndex: 1,
        explanation: 'Multi-omics: "¿Quién hace qué, cuándo, usando qué recursos, con qué consecuencias?" Responde preguntas de causalidad integrada.',
      },
      {
        text: '¿Cómo el machine learning/inteligencia artificial contribuye a metabolómica clínica?',
        answers: [
          'No tiene utilidad',
          'Identifica patrones metabolómicos complejos, predice respuesta terapéutica, descubre biomarcadores no obvios para precisión medicina',
          'Reemplaza totalmente análisis químico',
          'Solo se usa en simulaciones',
        ],
        correctAnswerIndex: 1,
        explanation: 'ML: PCA, random forests, redes neuronales encuentran firmas metabolómicas predictivas de depresión, respuesta a tratamiento, etc.',
      },
      {
        text: '¿Cuál sería un biomarcador metabolómico ideal para diagnosticar depresión relacionada con disbiosis?',
        answers: [
          'Un solo metabolito',
          'Combinación de AGCC bajos, altos metabolitos proinflamatorios (quinurenina, LPS), bajo GABA/serotonina disponibles con especificidad/sensibilidad >80%',
          'Solo cortisol elevado',
          'Solo recuento de bacterias',
        ],
        correctAnswerIndex: 1,
        explanation: 'Biomarcador robusto = firma multimetabolita validada en cohortes independientes con valor clínico predictivo.',
      },
      {
        text: '¿Hacia dónde se dirige la investigación del eje intestino-cerebro en próximos 5 años?',
        answers: [
          'Desaceleración de investigación',
          'Psicobióticos personalizados, perfilación metabolómica punto-de-atención (POC), terapia génica microbiana, interfaz computadora-cerebro basada en eje',
          'Vuelta a modelos únicos de etiología psiquiátrica',
          'Abandono de enfoque multi-omics',
        ],
        correctAnswerIndex: 1,
        explanation: 'Tendencias: medicina de precisión basada en microbiota, nuevas dianas terapéuticas, dispositivos diagnósticos rápidos, ingeniería microbiana.',
      },
      {
        text: '¿Cuál es el desafío más importante en traducción clínica de hallazgos metabolómicos?',
        answers: [
          'La metabolómica es demasiado cara',
          'Heterogeneidad fenotípica, causalidad vs correlación, estandarización de protocolos, validación independiente reproducible',
          'No hay desafío real',
          'Solo limitación técnica de equipos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Traducción clínica requiere: cohortes grandes, criterios diagnósticos estrictos, replicación independiente, aplicabilidad práctica.',
      },
      {
        text: '¿Cómo la epigenética se vincula con eje intestino-cerebro y metabolómica?',
        answers: [
          'No hay relación',
          'Metabolitos microbianos (AGCC, metabolitos AhR) modulan metilación de ADN y acetilación de histonas influyendo en expresión génica hospedadora',
          'La epigenética es separada de metabolómica',
          'Solo afecta reproducción',
        ],
        correctAnswerIndex: 1,
        explanation: 'Butirato es inhibidor de HDAC → activación de genes neuroprotectores. AGCC alteran metiloma del hospedero y microbiota.',
      },
      {
        text: '¿Qué son los "postbióticos"?',
        answers: [
          'Bacterias vivas modificadas genéticamente',
          'Metabolitos bacterianos, vesículas extracelulares y componentes no vivos con efectos fisiológicos, alternativa más estable a probióticos vivos',
          'Antibióticos de última generación',
          'Suplementos de carbohidratos',
        ],
        correctAnswerIndex: 1,
        explanation: 'Postbióticos: AGCC purificados, lipopolisacáridos atenuados, exosomas bacterianos. Mayor estabilidad, menor variabilidad que probióticos.',
      },
      {
        text: '¿Por qué la variabilidad interpersonal en respuesta a probióticos es tan alta?',
        answers: [
          'Los probióticos no funcionan',
          'Polimorfismos genéticos, composición basal microbiana diferente, hábitos dietarios, edad, sexo, medicaciones modulan colonización y efectos',
          'Es error de medición',
          'Solo funcionan en animales',
        ],
        correctAnswerIndex: 1,
        explanation: 'Respuesta probiótica es fenotipo multifactorial. Medicina de precisión: perfilar hospedero y microbiota basal predice respondedores.',
      },
      {
        text: '¿Cuál es la importancia de la "ventana crítica de desarrollo" en eje intestino-cerebro?',
        answers: [
          'No existe ventana crítica',
          'Los primeros años de vida son críticos para colonización microbiana normal y desarrollo neuroinflamatorio. Disbiosis temprana predispone a trastornos psiquiátricos',
          'El cerebro se desarrolla sin influencia microbiana',
          'La microbiota es irrelevante en infancia',
        ],
        correctAnswerIndex: 1,
        explanation: 'Microbiota en primeros 3 años → programación del SNC y sistema inmune. Disbiosis temprana (antibióticos, dieta pro-inflamatoria) impacta psiquiatría adulta.',
      },
    ],
  },
];
