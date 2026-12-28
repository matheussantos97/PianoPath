export type NoteLetter = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
export type NoteAccidental = 'natural' | 'sharp' | 'flat';

export interface NoteQuestion {
  midi: number;
  letter: NoteLetter;
  octave: number;
  accidental: NoteAccidental;
  context?: string;
}

export type IntervalQuality = 'Semitom' | 'Tom';

export type QuizChallenge =
  | { type: 'staff'; note: NoteQuestion }
  | { type: 'identify-key'; note: NoteQuestion; options: NoteQuestion[] }
  | { type: 'identify-interval'; notes: [NoteQuestion, NoteQuestion]; interval: IntervalQuality }
  | { type: 'play-scale'; scaleName: string; notes: NoteQuestion[] }
  | { type: 'play-chord'; chordName: string; notes: NoteQuestion[] };

export type FreeQuestion = QuizChallenge & { level: number };

export interface QuizTrainingPoint {
  title: string;
  explanation: string;
}

export interface QuizLevel {
  id: number;
  title: string;
  subtitle: string;
  questionCount: number;
  example: NoteQuestion;
  exampleNotes?: NoteQuestion[];
  training: QuizTrainingPoint[];
  questions: NoteQuestion[];
  challenges: QuizChallenge[];
  testDescription: string;
}

const semitones: Record<NoteLetter, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

export function createNote(
  letter: NoteLetter,
  octave: number,
  accidental: NoteAccidental = 'natural',
  context?: string
): NoteQuestion {
  const alteration = accidental === 'sharp' ? 1 : accidental === 'flat' ? -1 : 0;
  return {
    midi: 12 * (octave + 1) + semitones[letter] + alteration,
    letter,
    octave,
    accidental,
    context,
  };
}

const naturalNotes = [
  createNote('C', 4),
  createNote('D', 4),
  createNote('E', 4),
  createNote('F', 4),
  createNote('G', 4),
  createNote('A', 4),
  createNote('B', 4),
  createNote('C', 5),
];

const sharpNotes = [
  createNote('C', 4, 'sharp'),
  createNote('D', 4, 'sharp'),
  createNote('F', 4, 'sharp'),
  createNote('G', 4, 'sharp'),
  createNote('A', 4, 'sharp'),
];

const flatNotes = [
  createNote('D', 4, 'flat'),
  createNote('E', 4, 'flat'),
  createNote('F', 4, 'flat'),
  createNote('G', 4, 'flat'),
  createNote('A', 4, 'flat'),
  createNote('B', 4, 'flat'),
];

const trebleLineNotes = [
  createNote('E', 4),
  createNote('G', 4),
  createNote('B', 4),
  createNote('D', 5),
  createNote('F', 5),
];

const trebleSpaceNotes = [
  createNote('C', 4),
  createNote('D', 4),
  createNote('F', 4),
  createNote('A', 4),
  createNote('C', 5),
  createNote('E', 5),
];

const scale = (
  key: string,
  notes: Array<[NoteLetter, number, NoteAccidental?]>
) => notes.map(([letter, octave, accidental]) => createNote(letter, octave, accidental, key));

const majorScaleNotes = [
  ...scale('Dó maior', [
    ['C', 4], ['D', 4], ['E', 4], ['F', 4], ['G', 4], ['A', 4], ['B', 4], ['C', 5],
  ]),
  ...scale('Sol maior', [
    ['G', 4], ['A', 4], ['B', 4], ['C', 5], ['D', 5], ['E', 5], ['F', 5, 'sharp'], ['G', 5],
  ]),
  ...scale('Fá maior', [
    ['F', 4], ['G', 4], ['A', 4], ['B', 4, 'flat'], ['C', 5], ['D', 5], ['E', 5], ['F', 5],
  ]),
  ...scale('Mi maior', [
    ['E', 4], ['F', 4, 'sharp'], ['G', 4, 'sharp'], ['A', 4], ['B', 4], ['C', 5, 'sharp'], ['D', 5, 'sharp'], ['E', 5],
  ]),
];

const majorScaleChallenges = [
  { name: 'Dó maior', notes: majorScaleNotes.filter((note) => note.context === 'Dó maior') },
  { name: 'Sol maior', notes: majorScaleNotes.filter((note) => note.context === 'Sol maior') },
  { name: 'Fá maior', notes: majorScaleNotes.filter((note) => note.context === 'Fá maior') },
  { name: 'Mi maior', notes: majorScaleNotes.filter((note) => note.context === 'Mi maior') },
];

const minorScaleNotes = [
  ...scale('Lá menor natural', [
    ['A', 4], ['B', 4], ['C', 5], ['D', 5], ['E', 5], ['F', 5], ['G', 5], ['A', 5],
  ]),
  ...scale('Lá menor harmônica', [
    ['A', 4], ['B', 4], ['C', 5], ['D', 5], ['E', 5], ['F', 5], ['G', 5, 'sharp'], ['A', 5],
  ]),
  ...scale('Mi menor natural', [
    ['E', 4], ['F', 4, 'sharp'], ['G', 4], ['A', 4], ['B', 4], ['C', 5], ['D', 5], ['E', 5],
  ]),
  ...scale('Mi menor harmônica', [
    ['E', 4], ['F', 4, 'sharp'], ['G', 4], ['A', 4], ['B', 4], ['C', 5], ['D', 5, 'sharp'], ['E', 5],
  ]),
  ...scale('Lá menor melódica ascendente', [
    ['A', 4], ['B', 4], ['C', 5], ['D', 5], ['E', 5], ['F', 5, 'sharp'], ['G', 5, 'sharp'], ['A', 5],
  ]),
  ...scale('Mi menor melódica ascendente', [
    ['E', 4], ['F', 4, 'sharp'], ['G', 4], ['A', 4], ['B', 4], ['C', 5, 'sharp'], ['D', 5, 'sharp'], ['E', 5],
  ]),
];

const minorScaleChallenges = [
  { name: 'Lá menor natural', notes: minorScaleNotes.filter((note) => note.context === 'Lá menor natural') },
  { name: 'Lá menor harmônica', notes: minorScaleNotes.filter((note) => note.context === 'Lá menor harmônica') },
  { name: 'Mi menor natural', notes: minorScaleNotes.filter((note) => note.context === 'Mi menor natural') },
  { name: 'Mi menor harmônica', notes: minorScaleNotes.filter((note) => note.context === 'Mi menor harmônica') },
  { name: 'Lá menor melódica ascendente', notes: minorScaleNotes.filter((note) => note.context === 'Lá menor melódica ascendente') },
  { name: 'Mi menor melódica ascendente', notes: minorScaleNotes.filter((note) => note.context === 'Mi menor melódica ascendente') },
];

const majorChordChallenges = [
  { name: 'Dó maior', notes: [createNote('C', 4), createNote('E', 4), createNote('G', 4)] },
  { name: 'Ré maior', notes: [createNote('D', 4), createNote('F', 4, 'sharp'), createNote('A', 4)] },
  { name: 'Mi maior', notes: [createNote('E', 4), createNote('G', 4, 'sharp'), createNote('B', 4)] },
  { name: 'Fá maior', notes: [createNote('F', 4), createNote('A', 4), createNote('C', 5)] },
  { name: 'Sol maior', notes: [createNote('G', 4), createNote('B', 4), createNote('D', 5)] },
  { name: 'Lá maior', notes: [createNote('A', 4), createNote('C', 5, 'sharp'), createNote('E', 5)] },
  { name: 'Si maior', notes: [createNote('B', 4), createNote('D', 5, 'sharp'), createNote('F', 5, 'sharp')] },
];

const minorChordChallenges = [
  { name: 'Lá menor', notes: [createNote('A', 4), createNote('C', 5), createNote('E', 5)] },
  { name: 'Ré menor', notes: [createNote('D', 4), createNote('F', 4), createNote('A', 4)] },
  { name: 'Mi menor', notes: [createNote('E', 4), createNote('G', 4), createNote('B', 4)] },
  { name: 'Si menor', notes: [createNote('B', 4), createNote('D', 5), createNote('F', 5, 'sharp')] },
  { name: 'Dó menor', notes: [createNote('C', 4), createNote('E', 4, 'flat'), createNote('G', 4)] },
  { name: 'Fá menor', notes: [createNote('F', 4), createNote('A', 4, 'flat'), createNote('C', 5)] },
  { name: 'Sol menor', notes: [createNote('G', 4), createNote('B', 4, 'flat'), createNote('D', 5)] },
];

const naturalMinorChallenges = minorScaleChallenges.filter((challenge) => challenge.name.includes('natural'));
const alteredMinorChallenges = minorScaleChallenges.filter((challenge) =>
  challenge.name.includes('harmônica') || challenge.name.includes('melódica')
);

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

const intervalQuestionChallenges: QuizChallenge[] = [
  { type: 'identify-interval', notes: [createNote('C', 4), createNote('C', 4, 'sharp')], interval: 'Semitom' },
  { type: 'identify-interval', notes: [createNote('C', 4), createNote('D', 4)], interval: 'Tom' },
  { type: 'identify-interval', notes: [createNote('E', 4), createNote('F', 4)], interval: 'Semitom' },
  { type: 'identify-interval', notes: [createNote('F', 4), createNote('G', 4)], interval: 'Tom' },
  { type: 'identify-interval', notes: [createNote('B', 4), createNote('C', 5)], interval: 'Semitom' },
  { type: 'identify-interval', notes: [createNote('G', 4), createNote('A', 4)], interval: 'Tom' },
  { type: 'identify-interval', notes: [createNote('A', 4), createNote('B', 4)], interval: 'Tom' },
  { type: 'identify-interval', notes: [createNote('D', 4), createNote('E', 4)], interval: 'Tom' },
];

function answerChoices(note: NoteQuestion, pool: NoteQuestion[] = Array.from({ length: 25 }, (_, index) => noteFromMidi(60 + index))): NoteQuestion[] {
  const decoys = shuffle(
    pool.filter((candidate) => candidate.midi !== note.midi)
  ).slice(0, 3);
  return shuffle([note, ...decoys]);
}

function staffChallenges(notes: NoteQuestion[]): QuizChallenge[] {
  return notes.map((note) => ({ type: 'staff', note }));
}

function keyChallenges(notes: NoteQuestion[]): QuizChallenge[] {
  return notes.map((note) => ({ type: 'identify-key', note, options: answerChoices(note, notes) }));
}

function scaleChallenges(challenges: Array<{ name: string; notes: NoteQuestion[] }>): QuizChallenge[] {
  return challenges.map(({ name, notes }) => ({ type: 'play-scale', scaleName: name, notes }));
}

function chordChallenges(challenges: Array<{ name: string; notes: NoteQuestion[] }>): QuizChallenge[] {
  return challenges.map(({ name, notes }) => ({ type: 'play-chord', chordName: name, notes }));
}

export interface QuizModule {
  id: number;
  title: string;
  levelIds: number[];
}

export const quizModules: QuizModule[] = [
  { id: 1, title: 'Teclado e leitura de notas', levelIds: [1, 2, 3] },
  { id: 2, title: 'Alterações e distâncias', levelIds: [4, 5, 6] },
  { id: 3, title: 'Escalas e acordes maiores', levelIds: [7, 8, 9] },
  { id: 4, title: 'Escalas e acordes menores', levelIds: [10, 11, 12] },
];

export const quizLevels: QuizLevel[] = [
  {
    id: 1,
    title: 'Notas naturais no teclado',
    subtitle: 'Encontre Dó, Ré, Mi, Fá, Sol, Lá e Si pelas teclas e pelo som',
    questionCount: 8,
    example: createNote('C', 4),
    training: [
      { title: 'Grupos de teclas pretas', explanation: 'Use os grupos de duas e três teclas pretas como pontos de referência. O Dó fica imediatamente à esquerda de cada grupo de duas.' },
      { title: 'As sete teclas brancas', explanation: 'Da esquerda para a direita, o padrão é Dó, Ré, Mi, Fá, Sol, Lá e Si. Depois do Si, o padrão recomeça no Dó.' },
      { title: 'Oitavas', explanation: 'Uma oitava é a distância entre uma nota e sua próxima repetição: são doze semitons. O nome permanece igual, mas o som fica mais agudo ou mais grave.' },
      { title: 'Dó central', explanation: 'O Dó central é uma referência próxima ao meio do teclado. A partir dele, localize os outros Dós e reconheça o mesmo desenho em cada oitava.' },
    ],
    questions: naturalNotes,
    challenges: keyChallenges(naturalNotes),
    testDescription: 'Ouça o som apresentado e selecione o nome correto. Use o teclado de referência para comparar as alturas.',
  },
  {
    id: 2,
    title: 'Linhas da clave de Sol',
    subtitle: 'Leia as notas Mi, Sol, Si, Ré e Fá nas cinco linhas',
    questionCount: 8,
    example: createNote('E', 4),
    training: [
      { title: 'As cinco linhas', explanation: 'Na clave de Sol, conte sempre de baixo para cima: a linha inferior é Mi, seguida por Sol, Si, Ré e Fá na linha superior.' },
      { title: 'Encontre a posição', explanation: 'A cabeça da nota fica sobre a linha que determina seu nome. A haste pode apontar para cima ou para baixo, mas não muda a altura.' },
      { title: 'Associe pauta e teclado', explanation: 'Depois de identificar o nome na linha, encontre a tecla correspondente. O número da oitava diferencia notas com o mesmo nome.' },
    ],
    questions: trebleLineNotes,
    challenges: staffChallenges(trebleLineNotes),
    testDescription: 'Leia cada nota na clave de Sol e toque sua altura exata no teclado.',
  },
  {
    id: 3,
    title: 'Espaços e Dó central',
    subtitle: 'Leia as notas entre as linhas e a linha suplementar',
    questionCount: 8,
    example: createNote('C', 4),
    training: [
      { title: 'Os espaços da clave', explanation: 'De baixo para cima, os espaços da pauta são Fá, Lá, Dó e Mi. Cada espaço fica entre duas linhas e sobe uma nota por vez.' },
      { title: 'Dó central e linha suplementar', explanation: 'O Dó central fica logo abaixo da pauta, sobre uma pequena linha suplementar. O Ré fica no espaço acima dele e o Mi na primeira linha.' },
      { title: 'Suba e desça passo a passo', explanation: 'Linha e espaço se alternam. Percorra Dó, Ré, Mi, Fá e as notas seguintes sem saltar posições.' },
    ],
    questions: trebleSpaceNotes,
    challenges: staffChallenges(trebleSpaceNotes),
    testDescription: 'Identifique a posição nos espaços e na linha suplementar, depois toque a nota no teclado.',
  },
  {
    id: 4,
    title: 'Sustenidos',
    subtitle: 'Leia o símbolo ♯ e encontre a nota elevada em um semitom',
    questionCount: 8,
    example: createNote('C', 4, 'sharp'),
    training: [
      { title: 'O que significa ♯', explanation: 'O sustenido eleva a nota natural em um semitom. No teclado, isso corresponde a avançar para a tecla imediatamente à direita.' },
      { title: 'Leia antes de tocar', explanation: 'O sinal aparece à esquerda da cabeça da nota na pauta. Primeiro descubra o nome e a posição; depois aplique o sustenido.' },
      { title: 'Teclas brancas vizinhas', explanation: 'Entre Mi e Fá e entre Si e Dó não existe tecla preta. Por isso, Mi sustenido soa como Fá e Si sustenido soa como Dó.' },
    ],
    questions: sharpNotes,
    challenges: staffChallenges(sharpNotes),
    testDescription: 'Leia cada sustenido na pauta e toque a tecla que está um semitom acima da nota natural.',
  },
  {
    id: 5,
    title: 'Bemóis e enarmonia',
    subtitle: 'Reconheça ♭ e os nomes diferentes para o mesmo som',
    questionCount: 8,
    example: createNote('D', 4, 'flat'),
    training: [
      { title: 'O que significa ♭', explanation: 'O bemol abaixa a nota natural em um semitom. No teclado, avance para a tecla imediatamente à esquerda.' },
      { title: 'Uma tecla, dois nomes', explanation: 'Dó sustenido e Ré bemol podem indicar a mesma tecla e o mesmo som. Esses nomes diferentes para uma altura igual são chamados enarmônicos.' },
      { title: 'Nem sempre é uma tecla preta', explanation: 'Mi bemol é a tecla Ré, e Fá bemol é a tecla Mi. Leia a grafia indicada, mesmo quando a tecla correspondente for branca.' },
    ],
    questions: flatNotes,
    challenges: staffChallenges(flatNotes),
    testDescription: 'Leia a nota com bemol e toque a tecla correspondente, respeitando a grafia mostrada.',
  },
  {
    id: 6,
    title: 'Tons e semitons',
    subtitle: 'Compare distâncias entre notas no teclado e pelo som',
    questionCount: 8,
    example: createNote('C', 4),
    exampleNotes: intervalQuestionChallenges[0].type === 'identify-interval' ? intervalQuestionChallenges[0].notes : undefined,
    training: [
      { title: 'Semitom', explanation: 'É a menor distância entre duas teclas vizinhas do piano, incluindo teclas brancas e pretas. Dó a Dó sustenido é um semitom.' },
      { title: 'Tom', explanation: 'Um tom equivale a dois semitons. Dó a Ré percorre duas teclas vizinhas: Dó–Dó sustenido–Ré.' },
      { title: 'Exceções visuais', explanation: 'Mi–Fá e Si–Dó são semitons mesmo sem tecla preta entre eles. Conte a distância sonora, não apenas as teclas pretas.' },
    ],
    questions: intervalQuestionChallenges.flatMap((challenge) => challenge.type === 'identify-interval' ? challenge.notes : []),
    challenges: intervalQuestionChallenges,
    testDescription: 'Ouça cada par de notas e escolha se a distância entre elas é de um semitom ou um tom.',
  },
  {
    id: 7,
    title: 'Escalas maiores: Dó e Sol',
    subtitle: 'Pratique a fórmula maior em duas tonalidades',
    questionCount: 4,
    example: createNote('C', 4),
    training: [
      { title: 'Fórmula da escala maior', explanation: 'A sequência é tom, tom, semitom, tom, tom, tom, semitom. Ela organiza sete notas até a repetição da tônica.' },
      { title: 'Dó maior', explanation: 'Dó maior usa apenas teclas brancas: Dó, Ré, Mi, Fá, Sol, Lá, Si e o próximo Dó.' },
      { title: 'Sol maior', explanation: 'Sol maior tem um sustenido: Fá sustenido. A distância entre Mi e Fá sustenido mantém o tom necessário na fórmula.' },
    ],
    questions: majorScaleChallenges.slice(0, 2).flatMap((challenge) => challenge.notes),
    challenges: scaleChallenges(majorScaleChallenges.slice(0, 2)),
    testDescription: 'Toque a escala pedida, subindo uma oitava e respeitando os sustenidos da tonalidade.',
  },
  {
    id: 8,
    title: 'Escalas maiores: Fá e Mi',
    subtitle: 'Aplique bemóis e sustenidos nas tonalidades',
    questionCount: 4,
    example: createNote('B', 4, 'flat', 'Fá maior'),
    training: [
      { title: 'Fá maior', explanation: 'Fá maior tem um bemol: Si bemol. As demais notas seguem a fórmula da escala maior.' },
      { title: 'Mi maior', explanation: 'Mi maior tem quatro sustenidos: Fá, Dó, Sol e Ré sustenidos. Eles valem durante a escala, sem repetir o sinal em cada nota.' },
      { title: 'Armadura de clave', explanation: 'Os sinais colocados junto à clave formam a armadura e indicam alterações válidas para toda a tonalidade.' },
    ],
    questions: majorScaleChallenges.slice(2).flatMap((challenge) => challenge.notes),
    challenges: scaleChallenges(majorScaleChallenges.slice(2)),
    testDescription: 'Complete a escala de Fá ou Mi maior seguindo as alterações ensinadas.',
  },
  {
    id: 9,
    title: 'Tríades maiores',
    subtitle: 'Forme acordes com fundamental, terça maior e quinta',
    questionCount: majorChordChallenges.length,
    example: createNote('C', 4),
    training: [
      { title: 'Três notas da escala', explanation: 'Uma tríade maior usa o primeiro, o terceiro e o quinto graus da escala. Em Dó maior, são Dó, Mi e Sol.' },
      { title: 'Distâncias da tríade', explanation: 'Da fundamental à terça maior há quatro semitons; da terça à quinta há três. Essa combinação caracteriza o acorde maior.' },
      { title: 'Monte no teclado', explanation: 'Toque as três notas do acorde, uma de cada vez. A ordem pode variar; o conjunto correto forma a tríade.' },
    ],
    questions: majorChordChallenges.flatMap((challenge) => challenge.notes),
    challenges: chordChallenges(majorChordChallenges),
    testDescription: 'Monte cada tríade maior tocando a fundamental, a terça e a quinta no teclado.',
  },
  {
    id: 10,
    title: 'Escalas menores naturais',
    subtitle: 'Entenda os graus menores em Lá e Mi',
    questionCount: 4,
    example: createNote('A', 4),
    training: [
      { title: 'Fórmula da menor natural', explanation: 'Os graus são 1, 2, ♭3, 4, 5, ♭6 e ♭7. Em Lá menor natural, todas as notas são teclas brancas.' },
      { title: 'Relativa maior', explanation: 'Lá menor natural compartilha as notas de Dó maior. Mi menor natural compartilha as notas de Sol maior.' },
      { title: 'Atenção às alterações', explanation: 'Mi menor natural tem Fá sustenido, herdado da tonalidade de Sol maior. Siga a sequência escrita sem alterar os graus da forma natural.' },
    ],
    questions: naturalMinorChallenges.flatMap((challenge) => challenge.notes),
    challenges: scaleChallenges(naturalMinorChallenges),
    testDescription: 'Toque uma escala menor natural de Lá ou Mi, subindo uma oitava.',
  },
  {
    id: 11,
    title: 'Escalas menores harmônicas e melódicas',
    subtitle: 'Compare as formas alteradas de Lá e Mi menores',
    questionCount: 4,
    example: createNote('G', 5, 'sharp', 'Lá menor harmônica'),
    training: [
      { title: 'Menor harmônica', explanation: 'Eleve o sétimo grau da escala menor natural em um semitom. Em Lá menor, Sol vira Sol sustenido.' },
      { title: 'Menor melódica ascendente', explanation: 'Na forma ascendente ensinada aqui, eleve o sexto e o sétimo graus. Em Lá menor, Fá e Sol viram sustenidos.' },
      { title: 'Compare as formas', explanation: 'As notas alteradas mudam o caminho de volta à tônica. Identifique se o desafio pede a forma harmônica ou melódica antes de tocar.' },
    ],
    questions: alteredMinorChallenges.flatMap((challenge) => challenge.notes),
    challenges: scaleChallenges(alteredMinorChallenges),
    testDescription: 'Toque a escala menor harmônica ou melódica ascendente indicada, observando suas alterações.',
  },
  {
    id: 12,
    title: 'Tríades menores',
    subtitle: 'Monte acordes menores e compare a terça',
    questionCount: minorChordChallenges.length,
    example: createNote('A', 4),
    training: [
      { title: 'Terça menor', explanation: 'A tríade menor usa a fundamental, a terça menor e a quinta. Da fundamental à terça menor há três semitons.' },
      { title: 'Compare maior e menor', explanation: 'A diferença entre as duas tríades está na terça: abaixe a terça do acorde maior em um semitom para formar o menor.' },
      { title: 'Exemplo em Dó', explanation: 'Dó maior é Dó–Mi–Sol. Dó menor é Dó–Mi bemol–Sol: a fundamental e a quinta permanecem.' },
    ],
    questions: minorChordChallenges.flatMap((challenge) => challenge.notes),
    challenges: chordChallenges(minorChordChallenges),
    testDescription: 'Monte cada tríade menor com a fundamental, a terça menor e a quinta.',
  },
];

export function createLevelRound(level: QuizLevel): FreeQuestion[] {
  if (level.challenges.length === 0) {
    throw new Error(`O nível ${level.id} não possui desafios configurados.`);
  }

  const selected: QuizChallenge[] = [];
  while (selected.length < level.questionCount) {
    selected.push(...shuffle(level.challenges).slice(0, level.questionCount - selected.length));
  }

  return shuffle(selected.map((challenge) => ({ ...challenge, level: level.id })));
}

export function noteFromMidi(midi: number): NoteQuestion {
  const pitchClass = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const notes: Record<number, [NoteLetter, NoteAccidental]> = {
    0: ['C', 'natural'],
    1: ['C', 'sharp'],
    2: ['D', 'natural'],
    3: ['D', 'sharp'],
    4: ['E', 'natural'],
    5: ['F', 'natural'],
    6: ['F', 'sharp'],
    7: ['G', 'natural'],
    8: ['G', 'sharp'],
    9: ['A', 'natural'],
    10: ['A', 'sharp'],
    11: ['B', 'natural'],
  };
  const [letter, accidental] = notes[pitchClass];
  return createNote(letter, octave, accidental);
}

function randomChallengeFromLevel(level: QuizLevel): FreeQuestion {
  const challenge = level.challenges[Math.floor(Math.random() * level.challenges.length)];
  return { ...challenge, level: level.id };
}

export function createFreeRound(maxLevel: number, questionCount = 10): FreeQuestion[] {
  if (!Number.isInteger(maxLevel) || maxLevel < 1 || maxLevel > quizLevels.length) {
    throw new RangeError(`O limite do modo livre deve estar entre 1 e ${quizLevels.length}.`);
  }
  if (!Number.isInteger(questionCount) || questionCount < 1) {
    throw new RangeError('A rodada precisa ter pelo menos uma questão.');
  }

  const totalQuestionCount = Math.max(questionCount, maxLevel);
  const round = quizLevels
    .slice(0, maxLevel)
    .map(randomChallengeFromLevel);

  while (round.length < totalQuestionCount) {
    const level = quizLevels[Math.floor(Math.random() * maxLevel)];
    round.push(randomChallengeFromLevel(level));
  }

  return shuffle(round);
}

export function formatNoteName(note: NoteQuestion, includeOctave = true): string {
  const names: Record<NoteLetter, string> = {
    C: 'Dó',
    D: 'Ré',
    E: 'Mi',
    F: 'Fá',
    G: 'Sol',
    A: 'Lá',
    B: 'Si',
  };
  const accidental = note.accidental === 'sharp' ? '♯' : note.accidental === 'flat' ? '♭' : '';
  return `${names[note.letter]}${accidental}${includeOctave ? note.octave : ''}`;
}

export function staffStep(note: NoteQuestion): number {
  const letterSteps: Record<NoteLetter, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  return 7 * (note.octave - 4) + letterSteps[note.letter];
}
