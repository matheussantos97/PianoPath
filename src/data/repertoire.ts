export interface RepertoireSong {
  id: string;
  title: string;
  composer: string;
  style: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  estimatedHours: number;
  prerequisites: string[];
  sections: string[];
  sourceNote: string;
}

export const repertoire: RepertoireSong[] = [
  {
    id: 'ode-alegria',
    title: 'Ode à Alegria',
    composer: 'Ludwig van Beethoven',
    style: 'Clássico',
    difficulty: 'Iniciante',
    estimatedHours: 3,
    prerequisites: ['notas-teclado', 'ritmo-pulso'],
    sections: ['Introdução', 'Tema A', 'Tema B', 'Final'],
    sourceNote: 'Obra em domínio público'
  },
  {
    id: 'hino-alegria',
    title: 'Hino da Alegria',
    composer: 'Tradicional / Beethoven',
    style: 'Clássico',
    difficulty: 'Iniciante',
    estimatedHours: 4,
    prerequisites: ['pentagrama', 'independencia'],
    sections: ['Melodia', 'Acompanhamento', 'Execução conjunta'],
    sourceNote: 'Melodia em domínio público'
  },
  {
    id: 'himno-marchinha',
    title: 'Pequena Marcha',
    composer: 'Claude Gervaise',
    style: 'Renascimento',
    difficulty: 'Intermediário',
    estimatedHours: 6,
    prerequisites: ['coordenacao-maos', 'leitura-primeira-vista'],
    sections: ['Primeira parte', 'Segunda parte', 'Repetição'],
    sourceNote: 'Obra em domínio público'
  },
  {
    id: 'minueto-g',
    title: 'Minueto em Sol',
    composer: 'Christian Petzold',
    style: 'Barroco',
    difficulty: 'Intermediário',
    estimatedHours: 8,
    prerequisites: ['coordenacao-maos', 'leitura-primeira-vista', 'dinamica'],
    sections: ['A', 'Trio', 'Repetição'],
    sourceNote: 'Obra em domínio público'
  },
  {
    id: 'prelude-c',
    title: 'Prelúdio em Dó maior',
    composer: 'Johann Sebastian Bach',
    style: 'Barroco',
    difficulty: 'Intermediário',
    estimatedHours: 12,
    prerequisites: ['arpejos', 'coordenacao-maos', 'leitura-primeira-vista'],
    sections: ['Primeiros compassos', 'Desenvolvimento', 'Final'],
    sourceNote: 'Obra em domínio público'
  },
  {
    id: 'claire-lune',
    title: 'Clair de Lune',
    composer: 'Claude Debussy',
    style: 'Impressionista',
    difficulty: 'Avançado',
    estimatedHours: 40,
    prerequisites: ['arpejos', 'pedal', 'interpretacao', 'repertorio-avancado'],
    sections: ['Exposição', 'Desenvolvimento', 'Recapitulação', 'Final'],
    sourceNote: 'Obra em domínio público'
  }
];
