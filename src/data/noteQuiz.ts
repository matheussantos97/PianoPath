export type NoteLetter = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
export type NoteAccidental = 'natural' | 'sharp' | 'flat';

export interface NoteQuestion {
  midi: number;
  letter: NoteLetter;
  octave: number;
  accidental: NoteAccidental;
  context?: string;
}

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
  training: QuizTrainingPoint[];
  questions: NoteQuestion[];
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

const accidentalNotes = [
  createNote('C', 4, 'sharp'),
  createNote('D', 4, 'flat'),
  createNote('D', 4, 'sharp'),
  createNote('E', 4, 'flat'),
  createNote('F', 4, 'sharp'),
  createNote('G', 4, 'flat'),
  createNote('G', 4, 'sharp'),
  createNote('A', 4, 'flat'),
  createNote('A', 4, 'sharp'),
  createNote('B', 4, 'flat'),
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

export type FreeQuestion =
  | { type: 'staff'; level: number; note: NoteQuestion }
  | { type: 'identify-key'; level: number; note: NoteQuestion; options: NoteQuestion[] }
  | { type: 'play-scale'; level: number; scaleName: string; notes: NoteQuestion[] }
  | { type: 'play-chord'; level: number; chordName: string; notes: NoteQuestion[] };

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
];

const minorScaleChallenges = [
  { name: 'Lá menor natural', notes: minorScaleNotes.filter((note) => note.context === 'Lá menor natural') },
  { name: 'Lá menor harmônica', notes: minorScaleNotes.filter((note) => note.context === 'Lá menor harmônica') },
  { name: 'Mi menor natural', notes: minorScaleNotes.filter((note) => note.context === 'Mi menor natural') },
  { name: 'Mi menor harmônica', notes: minorScaleNotes.filter((note) => note.context === 'Mi menor harmônica') },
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

export const quizLevels: QuizLevel[] = [
  {
    id: 1,
    title: 'Notas naturais',
    subtitle: 'Dó, Ré, Mi, Fá, Sol, Lá, Si e o próximo Dó',
    questionCount: 8,
    example: createNote('C', 4),
    training: [
      { title: 'Pentagrama', explanation: 'A pauta tem cinco linhas e quatro espaços. A nota muda de nome conforme sobe ou desce, alternando linha e espaço.' },
      { title: 'Clave de Sol', explanation: 'A clave indica como ler as linhas. Na clave de Sol, as linhas de baixo para cima são Mi, Sol, Si, Ré e Fá; os espaços são Fá, Lá, Dó e Mi.' },
      { title: 'Cabeça e haste', explanation: 'A posição da cabeça da nota indica qual tecla tocar. Nesta primeira fase todas são semínimas: a cabeça preenchida com haste vale um pulso no compasso 4/4.' },
      { title: 'Dó central', explanation: 'O Dó central fica em uma pequena linha suplementar abaixo da pauta da clave de Sol. Subindo, as notas seguem Ré, Mi, Fá, Sol, Lá, Si e Dó.' },
    ],
    questions: naturalNotes,
  },
  {
    id: 2,
    title: 'Sustenidos e bemóis',
    subtitle: 'Reconheça alterações e encontre as teclas pretas',
    questionCount: 10,
    example: createNote('C', 4, 'sharp'),
    training: [
      { title: 'Sustenido (♯)', explanation: 'O sustenido eleva a nota natural em um semitom. No teclado, normalmente é a tecla preta imediatamente à direita.' },
      { title: 'Bemol (♭)', explanation: 'O bemol abaixa a nota natural em um semitom. No teclado, normalmente é a tecla preta imediatamente à esquerda.' },
      { title: 'Uma tecla, dois nomes', explanation: 'Dó sustenido e Ré bemol são nomes diferentes para a mesma tecla e o mesmo som no piano. São notas enarmônicas.' },
      { title: 'Leia antes de tocar', explanation: 'Primeiro identifique a linha ou o espaço da cabeça; depois leia o sinal de alteração antes dela. A alteração vale para a nota indicada.' },
    ],
    questions: accidentalNotes,
  },
  {
    id: 3,
    title: 'Escalas e acordes maiores',
    subtitle: 'Notas, escalas e tríades maiores',
    questionCount: 12,
    example: createNote('F', 5, 'sharp', 'Sol maior'),
    training: [
      { title: 'Fórmula da escala maior', explanation: 'A sequência de distâncias é tom, tom, semitom, tom, tom, tom, semitom. Ela organiza os sete graus até a oitava.' },
      { title: 'Tonalidades têm alterações', explanation: 'Sol maior tem Fá sustenido; Fá maior tem Si bemol; Mi maior tem quatro sustenidos. A tonalidade ajuda a prever quais notas aparecem alteradas.' },
      { title: 'Monte um acorde maior', explanation: 'A partir da escala, toque o primeiro, o terceiro e o quinto graus. Em Dó maior, Dó–Mi–Sol forma a tríade de Dó maior.' },
      { title: 'No desafio', explanation: 'Leia as notas na pauta, toque escalas maiores e monte acordes com fundamental, terça e quinta.' },
    ],
    questions: majorScaleNotes,
  },
  {
    id: 4,
    title: 'Escalas e acordes menores',
    subtitle: 'Formas menores e tríades',
    questionCount: 12,
    example: createNote('G', 5, 'sharp', 'Lá menor harmônica'),
    training: [
      { title: 'Escala menor natural', explanation: 'A menor natural usa os graus 1, 2, ♭3, 4, 5, ♭6 e ♭7. Lá menor natural usa as teclas brancas.' },
      { title: 'Escala menor harmônica', explanation: 'Na menor harmônica, elevamos o sétimo grau da escala natural em um semitom para criar uma sensível que conduz à tônica.' },
      { title: 'Compare as duas', explanation: 'Em Lá menor, a diferença é Sol na escala natural e Sol sustenido na harmônica. Em Mi menor harmônica, Ré vira Ré sustenido.' },
      { title: 'Monte um acorde menor', explanation: 'Para transformar uma tríade maior em menor, abaixe a terça em um semitom e mantenha a fundamental e a quinta. Dó–Mi–Sol vira Dó–Mi bemol–Sol.' },
      { title: 'No desafio', explanation: 'Leia notas, toque escalas menores e monte tríades menores. Observe se a escala pedida é natural ou harmônica.' },
    ],
    questions: minorScaleNotes,
  },
];

export function shuffleQuestions(level: QuizLevel): NoteQuestion[] {
  const questions = [...level.questions];
  for (let index = questions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [questions[index], questions[swapIndex]] = [questions[swapIndex], questions[index]];
  }
  return questions.slice(0, level.questionCount);
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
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

function answerChoices(note: NoteQuestion): NoteQuestion[] {
  const decoys = shuffle(
    Array.from({ length: 25 }, (_, index) => noteFromMidi(60 + index))
      .filter((candidate) => candidate.midi !== note.midi)
  ).slice(0, 3);
  return shuffle([note, ...decoys]);
}

function randomScaleChallenge(challenges: Array<{ name: string; notes: NoteQuestion[] }>) {
  return challenges[Math.floor(Math.random() * challenges.length)];
}

function randomNoteQuestion(level: number, questionType: 'staff' | 'identify-key'): FreeQuestion {
  const notePool = quizLevels[level - 1].questions;
  const note = notePool[Math.floor(Math.random() * notePool.length)];
  return questionType === 'identify-key'
    ? { type: questionType, level, note, options: answerChoices(note) }
    : { type: questionType, level, note };
}

function randomScaleQuestion(
  level: number,
  challenges: Array<{ name: string; notes: NoteQuestion[] }>
): FreeQuestion {
  const challenge = randomScaleChallenge(challenges);
  return { type: 'play-scale', level, scaleName: challenge.name, notes: challenge.notes };
}

function randomChordQuestion(
  level: number,
  challenges: Array<{ name: string; notes: NoteQuestion[] }>
): FreeQuestion {
  const challenge = randomScaleChallenge(challenges);
  return { type: 'play-chord', level, chordName: challenge.name, notes: challenge.notes };
}

export function createLevelRound(level: QuizLevel): FreeQuestion[] {
  if (level.id <= 2) {
    return shuffleQuestions(level).map((note) => ({ type: 'staff', level: level.id, note }));
  }

  const staffCount = level.questionCount - 8;
  const staffQuestions = shuffle(level.questions)
    .slice(0, staffCount)
    .map<FreeQuestion>((note) => ({ type: 'staff', level: level.id, note }));
  const scaleChallenges = level.id === 3 ? majorScaleChallenges : minorScaleChallenges;
  const chordChallenges = level.id === 3 ? majorChordChallenges : minorChordChallenges;
  const scaleQuestions: FreeQuestion[] = shuffle(scaleChallenges)
    .slice(0, 4)
    .map((challenge) => ({
      type: 'play-scale',
      level: level.id,
      scaleName: challenge.name,
      notes: challenge.notes,
    }));
  const chordQuestions: FreeQuestion[] = shuffle(chordChallenges)
    .slice(0, 4)
    .map((challenge) => ({
      type: 'play-chord',
      level: level.id,
      chordName: challenge.name,
      notes: challenge.notes,
    }));
  return shuffle([...staffQuestions, ...scaleQuestions, ...chordQuestions]);
}

export function createFreeRound(maxLevel: number, questionCount = 10): FreeQuestion[] {
  const round: FreeQuestion[] = Array.from({ length: maxLevel }, (_, index) => {
    const level = index + 1;
    return randomNoteQuestion(level, Math.random() < 0.5 ? 'staff' : 'identify-key');
  });

  if (maxLevel >= 3) {
    round.push(randomScaleQuestion(3, majorScaleChallenges));
    round.push(randomChordQuestion(3, majorChordChallenges));
  }
  if (maxLevel >= 4) {
    round.push(randomScaleQuestion(4, minorScaleChallenges));
    round.push(randomChordQuestion(4, minorChordChallenges));
  }

  while (round.length < questionCount) {
    const level = Math.floor(Math.random() * maxLevel) + 1;
    if (level >= 4 && Math.random() < 0.5) {
      round.push(Math.random() < 0.5
        ? randomScaleQuestion(level, minorScaleChallenges)
        : randomChordQuestion(level, minorChordChallenges));
    } else if (level >= 3 && Math.random() < 0.5) {
      round.push(Math.random() < 0.5
        ? randomScaleQuestion(level, majorScaleChallenges)
        : randomChordQuestion(level, majorChordChallenges));
    } else {
      round.push(randomNoteQuestion(level, Math.random() < 0.5 ? 'staff' : 'identify-key'));
    }
  }
  return shuffle(round).slice(0, questionCount);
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
