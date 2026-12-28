export type LearningStatus =
  | 'nao_iniciado'
  | 'em_andamento'
  | 'estudado'
  | 'em_pratica'
  | 'dominado'
  | 'precisa_revisar';

export type Category =
  | 'Fundamentos'
  | 'Teoria'
  | 'Tecnica'
  | 'Leitura'
  | 'Musicalidade'
  | 'Harmonia'
  | 'Repertorio';

export interface LearningTopic {
  id: string;
  title: string;
  category: Category;
  description: string;
  estimatedMinutes: number;
  prerequisites: string[];
  objectives: string[];
  exercises: string[];
  masteryCriteria: string[];
}

export const curriculum: LearningTopic[] = [
  {
    id: 'conhecendo-piano',
    title: 'Conhecendo o instrumento',
    category: 'Fundamentos',
    description: 'Anatomia do piano, teclado, oitavas, registro grave e agudo.',
    estimatedMinutes: 60,
    prerequisites: [],
    objectives: ['Identificar partes do instrumento', 'Encontrar oitavas e registros'],
    exercises: ['Percorrer todas as oitavas', 'Comparar sons graves e agudos'],
    masteryCriteria: ['Nomeia as partes principais e encontra qualquer oitava com segurança']
  },
  {
    id: 'notas-teclado',
    title: 'Notas no teclado',
    category: 'Fundamentos',
    description: 'Nomes das notas, padrão das teclas pretas e localizacao do Dó central.',
    estimatedMinutes: 90,
    prerequisites: ['conhecendo-piano'],
    objectives: ['Localizar todas as notas brancas', 'Reconhecer o padrão C–D–E–F–G–A–B'],
    exercises: ['Encontrar 20 notas sorteadas', 'Cantar o nome antes de tocar'],
    masteryCriteria: ['Localiza notas em menos de três segundos sem contar a partir do Dó']
  },
  {
    id: 'postura',
    title: 'Postura e posição das mãos',
    category: 'Fundamentos',
    description: 'Alinhamento corporal, relaxamento, curva natural dos dedos e numeração.',
    estimatedMinutes: 75,
    prerequisites: ['conhecendo-piano'],
    objectives: ['Montar uma postura equilibrada', 'Usar 1–5 corretamente'],
    exercises: ['Check-up corporal', 'Arpejos simples com peso do braço'],
    masteryCriteria: ['Mantém postura e independência sem tensão por cinco minutos']
  },
  {
    id: 'ritmo-pulso',
    title: 'Pulso e leitura rítmica',
    category: 'Leitura',
    description: 'Pulso, divisão do compasso, semínimas, mínimas e semibreves.',
    estimatedMinutes: 120,
    prerequisites: ['conhecendo-piano'],
    objectives: ['Manter um pulso estável', 'Ler figuras básicas'],
    exercises: ['Contar 4 tempos', 'Tocar padrões de 1, 2 e 4 tempos'],
    masteryCriteria: ['Executa padrões simples no tempo com metrônomo']
  },
  {
    id: 'independencia',
    title: 'Independência dos dedos',
    category: 'Tecnica',
    description: 'Execução individual dos dedos com peso, relaxamento e uniformidade.',
    estimatedMinutes: 120,
    prerequisites: ['postura', 'notas-teclado'],
    objectives: ['Ativar cada dedo sem mover os demais', 'Produzir toque uniforme'],
    exercises: ['1–2–3–4–5 em cada mão', 'Cadernos alternados'],
    masteryCriteria: ['Executa cinco padrões sem tensão ou acentuação inconsistente']
  },
  {
    id: 'pentagrama',
    title: 'Pentagrama e clave de sol',
    category: 'Leitura',
    description: 'Leitura das linhas e espaços na clave de sol.',
    estimatedMinutes: 90,
    prerequisites: ['notas-teclado'],
    objectives: ['Ler linhas e espaços', 'Relacionar altura ao teclado'],
    exercises: ['Flashcards de notas', 'Trechos simples em clave de sol'],
    masteryCriteria: ['Lê uma melodia iniciantes sem parar por hesitação excessiva']
  },
  {
    id: 'clave-fa',
    title: 'Clave de fá',
    category: 'Leitura',
    description: 'Notas no pentagrama inferior e leitura da mão esquerda.',
    estimatedMinutes: 90,
    prerequisites: ['pentagrama'],
    objectives: ['Ler linhas e espaços em fá', 'Reconectar notas ao teclado'],
    exercises: ['Exercícios de reconhecimento', 'Mão esquerda isolada'],
    masteryCriteria: ['Executa padrões de cinco notas em clave de fá sem contar cada nota']
  },
  {
    id: 'intervalos',
    title: 'Intervalos',
    category: 'Teoria',
    description: 'Distância entre notas, intervalos melódicos e harmônicos.',
    estimatedMinutes: 120,
    prerequisites: ['notas-teclado'],
    objectives: ['Contar semitons', 'Distinguir intervalos básicos'],
    exercises: ['Cantar segundas e terças', 'Encontrar intervalos no teclado'],
    masteryCriteria: ['Identifica e toca terças, quartas, quintas e oitavas']
  },
  {
    id: 'escalas-maiores',
    title: 'Escalas maiores',
    category: 'Tecnica',
    description: 'Construção da escala maior e execução em dó maior.',
    estimatedMinutes: 150,
    prerequisites: ['intervalos', 'independencia'],
    objectives: ['Entender T–T–ST–T–T–T–ST', 'Tocar escalas paralelas'],
    exercises: ['Dó maior em duas oitavas', 'Identificação dos graus'],
    masteryCriteria: ['Executa Dó maior com dedos corretos e pulso uniforme']
  },
  {
    id: 'triades-maiores',
    title: 'Tríades maiores',
    category: 'Teoria',
    description: 'Formação de acordes maiores pela superposição de terças.',
    estimatedMinutes: 120,
    prerequisites: ['intervalos'],
    objectives: ['Montar 1–3–5', 'Identificar tríades maiores'],
    exercises: ['Acordes C, G, F e D', 'Tocar inversões'],
    masteryCriteria: ['Forma qualquer tríade maior em até dez segundos']
  },
  {
    id: 'triades-menores',
    title: 'Tríades menores',
    category: 'Teoria',
    description: 'Diferença entre tríades maiores e menores e formação das menores.',
    estimatedMinutes: 120,
    prerequisites: ['triades-maiores'],
    objectives: ['Reconhecer a terça menor', 'Montar acordes menores'],
    exercises: ['Am, Dm, Em e C menor', 'Comparação maior versus menor'],
    masteryCriteria: ['Distingue e monta os quatro tipos básicos de tríade']
  },
  {
    id: 'acordes-quatro',
    title: 'Acordes com sétima',
    category: 'Harmonia',
    description: 'Tétrades maiores, menores e dominantes.',
    estimatedMinutes: 150,
    prerequisites: ['triades-maiores', 'triades-menores'],
    objectives: ['Compreender sétima maior e menor', 'Reconhecer função dominante'],
    exercises: ['Cmaj7, C7, Cm7', 'Resolucao V–I'],
    masteryCriteria: ['Forma e resolve acordes básicos em todas as regiões do teclado']
  },
  {
    id: 'coordenacao-maos',
    title: 'Coordenação das mãos',
    category: 'Tecnica',
    description: 'Sincronização, padrões paralelos e movimentos independentes.',
    estimatedMinutes: 180,
    prerequisites: ['independencia', 'escalas-maiores'],
    objectives: ['Sincronizar ataques', 'Trabalhar ritmos mão a mão'],
    exercises: ['Escala em terças', 'Melodia com acompanhamento'],
    masteryCriteria: ['Toca trecho de cinco compassos sincronizado a 60 bpm']
  },
  {
    id: 'campo-harmonico',
    title: 'Campo harmônico',
    category: 'Teoria',
    description: 'Construção dos graus diatônicos e famílias de acordes.',
    estimatedMinutes: 180,
    prerequisites: ['escalas-maiores', 'triades-menores'],
    objectives: ['Construir campos maiores', 'Identificar funções harmônicas'],
    exercises: ['Campo de Dó maior', 'Progressões I–V–vi–IV'],
    masteryCriteria: ['Constrói o campo harmônico maior e identifica os graus']
  },
  {
    id: 'pedal',
    title: 'Pedal de sustentação',
    category: 'Musicalidade',
    description: 'Técnica de pedal, sincronização e legato.',
    estimatedMinutes: 120,
    prerequisites: ['coordenacao-maos'],
    objectives: ['Evitar manchas harmônicas', 'Usar pedal a tempo'],
    exercises: ['Pedal por acorde', 'Mudança limpa em harmonia'],
    masteryCriteria: ['Executa mudanças legato e limpas por dois minutos']
  },
  {
    id: 'repertorio-iniciante',
    title: 'Integração de repertório iniciante',
    category: 'Repertorio',
    description: 'Uso integrado de notas, acordes, ritmo e coordenação em músicas.',
    estimatedMinutes: 180,
    prerequisites: ['coordenacao-maos', 'ritmo-pulso'],
    objectives: ['Aprender por seções', 'Balancear as duas mãos'],
    exercises: ['Treinar mãos separadas', 'Montar transições lentas'],
    masteryCriteria: ['Toca uma peça iniciante completa sem interrupção']
  },
  {
    id: 'arpejos',
    title: 'Arpejos',
    category: 'Tecnica',
    description: 'Arpejos de tríades e execução em movimentos quebrados.',
    estimatedMinutes: 150,
    prerequisites: ['coordenacao-maos', 'triades-maiores'],
    objectives: ['Usar digitação adequada', 'Manter a fluidez'],
    exercises: ['Arpejos em Dó maior', 'Mudanças entre posições'],
    masteryCriteria: ['Executa duas oitavas com igualdade sonora']
  },
  {
    id: 'leitura-primeira-vista',
    title: 'Leitura à primeira vista',
    category: 'Leitura',
    description: 'Estratégias para leitura continua com antecipação e foco no ritmo.',
    estimatedMinutes: 180,
    prerequisites: ['pentagrama', 'clave-fa', 'ritmo-pulso'],
    objectives: ['Evitar parar', 'Antecipar padrões'],
    exercises: ['Leitura diária de peças curtas', 'Previsão de notas e acordes'],
    masteryCriteria: ['Lê cinco peças curtas sem pausa em andamento moderado']
  },
  {
    id: 'dinamica',
    title: 'Dinâmica e articulação',
    category: 'Musicalidade',
    description: 'Controle de intensidade, toque legato, staccato e fraseado.',
    estimatedMinutes: 150,
    prerequisites: ['coordenacao-maos'],
    objectives: ['Produzir contrastes', 'Articular com intenção'],
    exercises: ['Escalas em crescendo', 'Frases em legato e staccato'],
    masteryCriteria: ['Toca um trecho com três dinâmicas diferentes claramente distinguíveis']
  },
  {
    id: 'interpretacao',
    title: 'Interpretação musical',
    category: 'Musicalidade',
    description: 'Fraseado, agógica, caráter, tensão e resolução.',
    estimatedMinutes: 180,
    prerequisites: ['dinamica', 'repertorio-iniciante'],
    objectives: ['Criar frases coerentes', 'Transmitir caráter musical'],
    exercises: ['Comparar interpretações', 'Definir pontos de tensão'],
    masteryCriteria: ['Apresenta uma peça com forma e caráter consistentes']
  },
  {
    id: 'escalas-menores',
    title: 'Escalas menores',
    category: 'Tecnica',
    description: 'Escalas natural, harmônica e melódica.',
    estimatedMinutes: 180,
    prerequisites: ['escalas-maiores'],
    objectives: ['Relacionar relativas', 'Reconhecer alterações'],
    exercises: ['Lá menor em três formas', 'Comparaçao paralela menor'],
    masteryCriteria: ['Toca as formas menores de Lá com a digitação correta']
  },
  {
    id: 'acompanhamento',
    title: 'Acompanhamento e vozes',
    category: 'Musicalidade',
    description: 'Padrões de acompanhamento, condução de vozes e ritmos populares.',
    estimatedMinutes: 180,
    prerequisites: ['campo-harmonico', 'coordenacao-maos'],
    objectives: ['Separar baixo e acordes', 'Usar padrões rítmicos'],
    exercises: ['Oom-pah', 'Baixo–acorde', 'Ritmos de valsa'],
    masteryCriteria: ['Acompanha uma progressão I–VI–II–V por oito compassos']
  },
  {
    id: 'inversoes',
    title: 'Inversões de acordes',
    category: 'Harmonia',
    description: 'Posições fundamental, primeira e segunda inversão.',
    estimatedMinutes: 150,
    prerequisites: ['triades-maiores', 'triades-menores'],
    objectives: ['Reconhecer notas no baixo', 'Conectar acordes suavemente'],
    exercises: ['Cadências com inversões', 'Condução mínima'],
    masteryCriteria: ['Monta todas as inversões de tríades maiores e menores']
  },
  {
    id: 'pentatonica',
    title: 'Escala pentatônica',
    category: 'Tecnica',
    description: 'Escalas pentatônicas maior e menor para improvisação básica.',
    estimatedMinutes: 120,
    prerequisites: ['escalas-maiores', 'escalas-menores'],
    objectives: ['Usar notas de tensão segura', 'Criar frases'],
    exercises: ['Licks de duas medidas', 'Improviso sobre loop'],
    masteryCriteria: ['Improvisa oito compassos coerentes sobre uma progressão simples']
  },
  {
    id: 'harmonia-funcional',
    title: 'Harmonia funcional',
    category: 'Teoria',
    description: 'Funções de tônica, subdominante e dominante em contexto.',
    estimatedMinutes: 180,
    prerequisites: ['campo-harmonico', 'acordes-quatro'],
    objectives: ['Identificar funções', 'Realizar cadências'],
    exercises: ['Análise de progressões', 'Rearmonização simples'],
    masteryCriteria: ['Analisa uma progressão popular e identifica funções principais']
  },
  {
    id: 'improvisacao',
    title: 'Improvisação melódica',
    category: 'Musicalidade',
    description: 'Motivos, questionamento, resposta, ritmo e desenvolvimento.',
    estimatedMinutes: 180,
    prerequisites: ['pentatonica', 'interpretacao'],
    objectives: ['Criar motivos curtos', 'Variar ritmo e contorno'],
    exercises: ['Pergunta e resposta', 'Desenvolvimento de um motivo'],
    masteryCriteria: ['Improvisa frase de 16 compassos com início, desenvolvimento e final']
  },
  {
    id: 'bossa-nova',
    title: 'Bossa nova e samba',
    category: 'Musicalidade',
    description: 'Ritmos sincopados, condução e harmonias características.',
    estimatedMinutes: 240,
    prerequisites: ['acompanhamento', 'harmonia-funcional'],
    objectives: ['Internalizar o groove', 'Tocar vozes e baixo'],
    exercises: ['Padrões rítmicos', 'Tensões 9, 11 e 13'],
    masteryCriteria: ['Acompanha uma música simples em estilo bossa nova']
  },
  {
    id: 'jazz-basico',
    title: 'Introdução ao jazz',
    category: 'Harmonia',
    description: 'Tétrades, II–V–I, voicings e swing básico.',
    estimatedMinutes: 240,
    prerequisites: ['harmonia-funcional', 'inversoes', 'improvisacao'],
    objectives: ['Executar II–V–I', 'Usar voicings enxutos'],
    exercises: ['Comping em II–V–I', 'Improviso pentatônico'],
    masteryCriteria: ['Toca e improvisa sobre II–V–I em Dó']
  },
  {
    id: 'repertorio-avancado',
    title: 'Preparação de repertório avançado',
    category: 'Repertorio',
    description: 'Planejamento técnico, musical e estratégico de obras complexas.',
    estimatedMinutes: 300,
    prerequisites: ['repertorio-iniciante', 'interpretacao', 'leitura-primeira-vista'],
    objectives: ['Analisar forma', 'Criar plano de estudo por seções'],
    exercises: ['Mapear dificuldades', 'Treinar transições'],
    masteryCriteria: ['Apresenta uma obra com forma, técnica e interpretação consistentes']
  }
];

export interface CurriculumModule {
  id: string;
  title: string;
  description: string;
  topicIds: string[];
}

export const curriculumModules: CurriculumModule[] = [
  { id: 'instrumento-teclado', title: 'Instrumento e teclado', description: 'Conheça o piano e localize as notas.', topicIds: ['conhecendo-piano', 'notas-teclado'] },
  { id: 'postura-maos', title: 'Postura e mãos', description: 'Prepare o corpo e desenvolva o controle dos dedos.', topicIds: ['postura', 'independencia'] },
  { id: 'ritmo', title: 'Pulso e ritmo', description: 'Entenda a pulsação e as figuras rítmicas.', topicIds: ['ritmo-pulso'] },
  { id: 'clave-sol', title: 'Leitura na clave de Sol', description: 'Leia as notas nas linhas e nos espaços.', topicIds: ['pentagrama'] },
  { id: 'clave-fa-fluencia', title: 'Clave de Fá e fluência', description: 'Leia a mão esquerda e pratique leitura contínua.', topicIds: ['clave-fa', 'leitura-primeira-vista'] },
  { id: 'intervalos', title: 'Distâncias entre notas', description: 'Compare alturas e reconheça intervalos.', topicIds: ['intervalos'] },
  { id: 'escalas-maiores', title: 'Escalas maiores', description: 'Construa tonalidades maiores e aplique a fórmula.', topicIds: ['escalas-maiores'] },
  { id: 'escalas-menores', title: 'Escalas menores e pentatônicas', description: 'Explore diferentes sonoridades e formas de escala.', topicIds: ['escalas-menores', 'pentatonica'] },
  { id: 'triades', title: 'Tríades maiores e menores', description: 'Monte acordes básicos e compare suas terças.', topicIds: ['triades-maiores', 'triades-menores'] },
  { id: 'acordes-inversoes', title: 'Acordes e inversões', description: 'Amplie as tríades e movimente suas posições.', topicIds: ['acordes-quatro', 'inversoes'] },
  { id: 'harmonia-funcional', title: 'Campo e funções harmônicas', description: 'Entenda como os acordes se relacionam.', topicIds: ['campo-harmonico', 'harmonia-funcional'] },
  { id: 'tecnica-teclado', title: 'Coordenação e arpejos', description: 'Una as mãos e ganhe fluidez nos movimentos.', topicIds: ['coordenacao-maos', 'arpejos'] },
  { id: 'expressao-musical', title: 'Expressão e musicalidade', description: 'Trabalhe dinâmica, pedal e interpretação.', topicIds: ['pedal', 'dinamica', 'interpretacao'] },
  { id: 'estilos-improvisacao', title: 'Acompanhamento e estilos', description: 'Aplique harmonia em ritmos e improvisos.', topicIds: ['acompanhamento', 'bossa-nova', 'jazz-basico', 'improvisacao'] },
  { id: 'repertorio', title: 'Repertório', description: 'Aplique os fundamentos em peças completas.', topicIds: ['repertorio-iniciante', 'repertorio-avancado'] },
];
