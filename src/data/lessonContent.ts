export type LessonVisual =
  | 'keyboard-octave'
  | 'keyboard-notes'
  | 'tone-semitone'
  | 'posture'
  | 'fingers'
  | 'rhythm'
  | 'treble-clef'
  | 'bass-clef'
  | 'intervals'
  | 'major-scale'
  | 'triad'
  | 'hands-together'
  | 'pedal'
  | 'dynamics'
  | 'arpeggio';

export interface LessonSection {
  heading: string;
  explanation: string;
  example: string;
}

export interface LessonContent {
  introduction: string;
  sections: LessonSection[];
  takeaway: string;
  visual?: LessonVisual;
}

export const lessonContent: Record<string, LessonContent> = {
  'conhecendo-piano': {
    introduction: 'O piano organiza sons graves e agudos em um padrão visual que se repete. Você não precisa decorar as 88 teclas uma a uma: primeiro reconheça o padrão e os grupos de teclas.',
    sections: [
      { heading: '1. Encontre os grupos de teclas pretas', explanation: 'As teclas pretas aparecem em grupos alternados de duas e três. Esse desenho é a principal referência para se localizar, mesmo sem olhar para o nome impresso das teclas.', example: 'O grupo de duas pretas fica entre as notas Dó–Ré–Mi. O grupo de três fica entre Fá–Sol–Lá–Si.' },
      { heading: '2. Entenda a oitava', explanation: 'Uma oitava é a distância entre uma nota e a próxima nota com o mesmo nome, mais grave ou mais aguda. O padrão de sete notas naturais se repete nessa distância.', example: 'Toque um Dó e depois o próximo Dó à direita: são a mesma nota em registros diferentes.' },
      { heading: '3. Observe os registros', explanation: 'À esquerda do teclado estão os sons graves; à direita, os agudos. O centro do instrumento é uma região de referência para começar a estudar.', example: 'Toque lentamente da esquerda para a direita e perceba o som subir; faça o caminho inverso para ouvi-lo descer.' }
    ],
    takeaway: 'A oitava repete o nome e o padrão das notas; o registro muda, não a identidade da nota.',
    visual: 'keyboard-octave'
  },
  'notas-teclado': {
    introduction: 'As sete notas naturais são Dó, Ré, Mi, Fá, Sol, Lá e Si. As teclas pretas representam alterações dessas notas e ajudam a reconhecer o desenho do teclado.',
    sections: [
      { heading: '1. Localize o Dó', explanation: 'O Dó é a tecla branca imediatamente à esquerda de cada grupo de duas teclas pretas. A partir dele, siga pelas teclas brancas até o próximo Dó.', example: 'No grupo de duas pretas: a branca antes é Dó, a do meio é Ré e a branca depois é Mi.' },
      { heading: '2. Distinga tom e semitom', explanation: 'No piano, semitom é o menor passo entre duas teclas vizinhas. Tom equivale a dois semitons. Entre Mi–Fá e Si–Dó há semitom natural; em várias outras notas naturais há uma tecla entre elas.', example: 'Dó–Ré é um tom (Dó–Dó sustenido–Ré). Mi–Fá é um semitom, pois não há tecla entre as duas.' },
      { heading: '3. Repita o padrão', explanation: 'Depois do Si, o desenho recomeça em Dó. A mesma nota reaparece em outras oitavas, mais grave ou mais aguda.', example: 'Encontre todos os Dós do teclado usando sempre o grupo de duas teclas pretas como referência.' }
    ],
    takeaway: 'Use os grupos de teclas pretas para se orientar; aprenda os semitons naturais Mi–Fá e Si–Dó.',
    visual: 'keyboard-notes'
  },
  'postura': {
    introduction: 'Uma postura equilibrada permite que os dedos e os braços se movimentem sem esforço desnecessário. O objetivo não é ficar rígido, mas manter apoio e liberdade.',
    sections: [
      { heading: '1. Ajuste banco e distância', explanation: 'Sente-se de modo que os antebraços cheguem às teclas aproximadamente paralelos ao chão. Deixe espaço para os cotovelos se moverem.', example: 'Toque algumas notas e confira se consegue avançar e recuar sem perder o equilíbrio.' },
      { heading: '2. Alinhe mãos e punhos', explanation: 'Mantenha o punho alinhado com o antebraço e os dedos curvados de forma natural. Evite dobrar o punho para cima ou para baixo.', example: 'Descanse a mão sobre as teclas como se segurasse uma pequena bola, sem apertar.' },
      { heading: '3. Relaxe entre os exercícios', explanation: 'Tensão persistente é um sinal para diminuir o andamento, reduzir a força ou fazer uma pausa. Técnica segura sempre vem antes da velocidade.', example: 'Toque cinco notas lentamente, solte os ombros e observe se a mão continua confortável.' }
    ],
    takeaway: 'Se houver dor, pare; reduza a exigência e procure orientação de um professor.',
    visual: 'posture'
  },
  'ritmo-pulso': {
    introduction: 'Pulso é a batida regular que sustenta a música. As figuras rítmicas indicam por quanto tempo cada som dura em relação a esse pulso.',
    sections: [
      { heading: '1. Sinta a batida', explanation: 'Antes de tocar, marque batidas iguais com a mão ou com o pé. O metrônomo ajuda a perceber se você acelera ou desacelera.', example: 'Configure 60 bpm: cada clique corresponde a uma batida por segundo.' },
      { heading: '2. Relacione as durações', explanation: 'Em um compasso simples de quatro tempos, uma semínima ocupa um tempo, uma mínima ocupa dois e uma semibreve ocupa quatro.', example: 'Conte “1, 2, 3, 4”: toque uma nota no tempo 1 e sustente até o 4 para praticar uma semibreve.' },
      { heading: '3. Conte em voz alta', explanation: 'Falar a contagem enquanto toca torna as subdivisões conscientes e reduz a dependência da memória muscular.', example: 'Bata quatro semínimas e depois duas mínimas, mantendo os quatro pulsos.' }
    ],
    takeaway: 'Mantenha o pulso constante; só aumente o metrônomo quando o padrão estiver confortável.',
    visual: 'rhythm'
  },
  independencia: {
    introduction: 'Independência dos dedos começa com movimentos pequenos, lentos e sem tensão. Os dedos não precisam ficar totalmente imóveis quando outro toca; o foco é controlar cada nota com conforto.',
    sections: [
      { heading: '1. Prepare uma posição de cinco notas', explanation: 'Coloque os dedos 1 a 5 em cinco teclas vizinhas, com a mão relaxada. O polegar é o dedo 1 e o mínimo é o 5.', example: 'Mão direita: Dó–Ré–Mi–Fá–Sol. Mão esquerda: Sol–Fá–Mi–Ré–Dó.' },
      { heading: '2. Toque um dedo de cada vez', explanation: 'Use um andamento lento e escute se cada nota tem volume parecido. Não pressione as teclas com força além do necessário.', example: 'Toque 1–2–3–4–5 e volte 5–4–3–2–1, contando em voz alta.' },
      { heading: '3. Varie padrões', explanation: 'Padrões curtos treinam coordenação sem transformar o exercício em uma corrida. Pare se perceber rigidez.', example: 'Pratique 1–3–2–4–3–5 e depois 5–3–4–2–3–1.' }
    ],
    takeaway: 'Precisão relaxada e som uniforme são mais importantes que velocidade.',
    visual: 'fingers'
  },
  pentagrama: {
    introduction: 'O pentagrama tem cinco linhas e quatro espaços. A clave indica como associar essas posições às notas; a clave de sol é uma das referências usadas para a região mais aguda.',
    sections: [
      { heading: '1. Leia linhas e espaços', explanation: 'As notas avançam alternando entre uma linha e o espaço seguinte. A sequência sobe ou desce conforme a posição no pentagrama.', example: 'Na clave de sol, as linhas de baixo para cima são Mi–Sol–Si–Ré–Fá; os espaços são Fá–Lá–Dó–Mi.' },
      { heading: '2. Use uma nota conhecida', explanation: 'Memorize poucas referências primeiro e conte os passos vizinhos a partir delas. Isso cria uma ponte entre partitura e teclado.', example: 'Encontre o Sol da segunda linha e localize a mesma nota no teclado.' },
      { heading: '3. Antecipe antes de tocar', explanation: 'Observe se a nota está em linha ou espaço, sua direção em relação à anterior e o ritmo. Ler pequenos grupos é mais útil do que decodificar cada nota isoladamente.', example: 'Leia três notas de um trecho e diga seus nomes antes de tocar.' }
    ],
    takeaway: 'A posição vertical mostra a altura; a clave dá nome às linhas e aos espaços.',
    visual: 'treble-clef'
  },
  'clave-fa': {
    introduction: 'A clave de fá é usada para escrever notas mais graves, normalmente tocadas pela mão esquerda no piano.',
    sections: [
      { heading: '1. Reconheça a referência da clave', explanation: 'Os dois pontos da clave de fá cercam a linha da nota Fá. A partir dela, conte as notas por linhas e espaços.', example: 'As linhas de baixo para cima são Sol–Si–Ré–Fá–Lá; os espaços são Lá–Dó–Mi–Sol.' },
      { heading: '2. Conecte partitura e teclado', explanation: 'A mesma nota pode aparecer em diferentes oitavas. Use o Dó central como referência entre as regiões das duas claves.', example: 'Localize o Fá da quarta linha e compare sua posição com o Dó central.' },
      { heading: '3. Leia em grupos pequenos', explanation: 'Pratique primeiro sem pressa, olhando a direção do desenho musical e os intervalos entre as notas.', example: 'Leia cinco notas vizinhas e toque-as com a mão esquerda.' }
    ],
    takeaway: 'Na clave de fá, a linha entre os pontos da clave é Fá.',
    visual: 'bass-clef'
  },
  intervalos: {
    introduction: 'Intervalo é a distância entre duas notas. No teclado, conte cada passo de tecla vizinha como um semitom; dois semitons formam um tom.',
    sections: [
      { heading: '1. Conte semitons', explanation: 'Inclua teclas brancas e pretas no percurso. A distância é o número de passos entre a primeira e a segunda nota.', example: 'Dó–Ré tem dois semitons (um tom); Dó–Mi tem quatro semitons.' },
      { heading: '2. Compare melódico e harmônico', explanation: 'O intervalo é melódico quando as notas são tocadas uma depois da outra; é harmônico quando soam ao mesmo tempo.', example: 'Toque Dó e depois Sol. Em seguida, toque Dó e Sol juntos.' },
      { heading: '3. Ouça a relação', explanation: 'Cantar ou reconhecer a sensação do intervalo complementa a contagem visual. Treine em diferentes regiões do teclado.', example: 'Toque Dó–Sol e depois Ré–Lá; observe que ambos formam uma quinta justa.' }
    ],
    takeaway: 'Conte as teclas vizinhas para medir semitons e pratique também ouvindo os intervalos.',
    visual: 'intervals'
  },
  'escalas-maiores': {
    introduction: 'Uma escala maior é uma sequência de sete notas organizada por uma fórmula fixa de tons e semitons.',
    sections: [
      { heading: '1. Aprenda a fórmula', explanation: 'Entre os graus, a sequência é tom, tom, semitom, tom, tom, tom, semitom. Ela fecha no próximo Dó, uma oitava acima.', example: 'Em Dó maior: Dó–Ré (tom), Ré–Mi (tom), Mi–Fá (semitom), depois Sol, Lá, Si e Dó.' },
      { heading: '2. Pratique a digitação', explanation: 'A passagem do polegar ajuda a mão a continuar a escala sem torcer o punho. Comece em andamento lento e com movimento confortável.', example: 'Na mão direita em Dó maior, o polegar passa por baixo depois do Mi para tocar Fá.' },
      { heading: '3. Toque e nomeie', explanation: 'Falar os nomes das notas enquanto toca conecta a sequência física à compreensão teórica.', example: 'Suba e desça uma oitava, dizendo cada nota e mantendo o metrônomo constante.' }
    ],
    takeaway: 'A fórmula de tons e semitons pode ser aplicada para construir qualquer escala maior.',
    visual: 'major-scale'
  },
  'triades-maiores': {
    introduction: 'Uma tríade é um acorde formado por três notas. A tríade maior combina fundamental, terça maior e quinta justa.',
    sections: [
      { heading: '1. Monte a partir da fundamental', explanation: 'Encontre a nota que dá nome ao acorde e conte intervalos para acrescentar terça maior e quinta justa.', example: 'Dó maior contém Dó–Mi–Sol: quatro semitons até Mi e mais três até Sol.' },
      { heading: '2. Toque as notas juntas', explanation: 'As três notas tocadas simultaneamente formam a posição fundamental do acorde. Escute a sonoridade e confirme cada nota.', example: 'Toque Dó–Mi–Sol com a mão direita e depois uma oitava abaixo.' },
      { heading: '3. Compare outras fundamentais', explanation: 'A fórmula de intervalos continua igual ao mudar o ponto de partida, mas algumas notas podem ser teclas pretas.', example: 'Ré maior é Ré–Fá sustenido–Lá.' }
    ],
    takeaway: 'A fórmula da tríade maior é 1–3–5, com terça maior e quinta justa.',
    visual: 'triad'
  },
  'triades-menores': {
    introduction: 'A tríade menor tem a mesma fundamental e quinta justa da maior, mas a terça é menor. Essa única mudança altera o caráter do acorde.',
    sections: [
      { heading: '1. Compare as terças', explanation: 'A terça menor está um semitom abaixo da terça maior. Compare os acordes a partir da mesma fundamental.', example: 'Dó maior é Dó–Mi–Sol; Dó menor é Dó–Mi bemol–Sol.' },
      { heading: '2. Conte a fórmula', explanation: 'A tríade menor tem três semitons da fundamental até a terça e quatro da terça até a quinta.', example: 'Lá menor é Lá–Dó–Mi.' },
      { heading: '3. Reconheça pelo ouvido', explanation: 'Toque maior e menor em sequência, primeiro como bloco e depois nota por nota. Não dependa apenas de associar um acorde a uma emoção.', example: 'Alterne Dó maior e Dó menor e identifique qual nota mudou.' }
    ],
    takeaway: 'Fórmula menor: fundamental, terça menor e quinta justa.',
    visual: 'triad'
  },
  'acordes-quatro': {
    introduction: 'Acordes com sétima acrescentam uma quarta nota à tríade. Essa nota cria cores harmônicas e ajuda a definir a função do acorde.',
    sections: [
      { heading: '1. Acrescente a sétima', explanation: 'A sétima é contada a partir da fundamental, respeitando a qualidade pedida no símbolo do acorde.', example: 'Cmaj7: Dó–Mi–Sol–Si. C7: Dó–Mi–Sol–Si bemol.' },
      { heading: '2. Compare as qualidades', explanation: 'Acordes com sétima maior e com sétima menor diferem por um semitom na última nota do exemplo em Dó.', example: 'Toque Cmaj7 e depois C7; perceba como Si muda para Si bemol.' },
      { heading: '3. Resolva a dominante', explanation: 'O acorde dominante costuma criar tensão que pede resolução para a tônica. Ouça esse movimento em vez de apenas decorar os símbolos.', example: 'Toque G7 e em seguida C maior: Sol–Si–Ré–Fá resolve em Dó–Mi–Sol.' }
    ],
    takeaway: 'Leia o símbolo com atenção: a sétima indicada muda o som e a função do acorde.',
    visual: 'triad'
  },
  'coordenacao-maos': {
    introduction: 'Coordenação é treinar as duas mãos para realizarem ações simultâneas ou diferentes sem perder pulso, clareza e relaxamento.',
    sections: [
      { heading: '1. Aprenda cada parte separadamente', explanation: 'Conheça as notas, o ritmo e a digitação de cada mão antes de juntá-las. Isso reduz a quantidade de novidades ao mesmo tempo.', example: 'Pratique a melodia três vezes com a direita e o acompanhamento três vezes com a esquerda.' },
      { heading: '2. Encontre os pontos de encontro', explanation: 'Marque em quais batidas as mãos tocam juntas e quais notas devem acontecer entre esses encontros.', example: 'Bata o ritmo das duas mãos na tampa do piano antes de tocar as notas.' },
      { heading: '3. Diminua o andamento', explanation: 'Use um andamento em que consiga pensar e antecipar os movimentos. Aumente gradualmente apenas após repetições corretas.', example: 'Comece a 50 bpm; suba cinco bpm quando executar o trecho três vezes sem parar.' }
    ],
    takeaway: 'Junte as mãos em trechos pequenos e lentos; velocidade vem depois da coordenação.',
    visual: 'hands-together'
  },
  'campo-harmonico': {
    introduction: 'O campo harmônico reúne os acordes construídos com as notas de uma escala. Cada acorde ocupa um grau e pode cumprir um papel na progressão.',
    sections: [
      { heading: '1. Empilhe notas da escala', explanation: 'Para cada nota da escala, forme uma tríade usando uma nota sim, outra não: fundamental, terça e quinta.', example: 'Em Dó maior, o acorde do primeiro grau é Dó–Mi–Sol; o do segundo é Ré–Fá–Lá.' },
      { heading: '2. Nomeie os graus', explanation: 'Os graus são indicados por algarismos romanos. Em uma tonalidade maior, as tríades seguem o padrão maior, menor, menor, maior, maior, menor, diminuto.', example: 'Em Dó maior: I Dó, ii Ré menor, iii Mi menor, IV Fá, V Sol, vi Lá menor, vii° Si diminuto.' },
      { heading: '3. Use em uma progressão', explanation: 'Progressões combinam acordes para criar movimento e retorno. Toque cada acorde como bloco e depois experimente um padrão de acompanhamento.', example: 'I–V–vi–IV em Dó: Dó, Sol, Lá menor e Fá.' }
    ],
    takeaway: 'O campo harmônico é uma família de acordes derivada de uma escala, não uma lista aleatória.',
    visual: 'triad'
  },
  pedal: {
    introduction: 'O pedal de sustentação prolonga o som depois que os dedos deixam as teclas. Seu uso deve acompanhar a harmonia para manter clareza.',
    sections: [
      { heading: '1. Conheça o mecanismo', explanation: 'No piano acústico, o pedal direito permite que as cordas continuem vibrando. No teclado digital, o efeito costuma ser simulado.', example: 'Toque uma nota curta, pressione o pedal e solte a tecla para perceber a sustentação.' },
      { heading: '2. Troque junto com a harmonia', explanation: 'Para evitar que acordes diferentes se misturem, levante e pressione o pedal novamente quando o acorde mudar.', example: 'Toque Dó maior, troque para Sol maior e faça uma troca rápida entre os acordes.' },
      { heading: '3. Ouça o resultado', explanation: 'O pedal não substitui o legato dos dedos. Use pouco e escute se as notas continuam limpas.', example: 'Toque a mesma progressão com e sem pedal; compare a definição das notas.' }
    ],
    takeaway: 'Pedal limpo acompanha as mudanças harmônicas e nunca deve encobrir o som.',
    visual: 'pedal'
  },
  'repertorio-iniciante': {
    introduction: 'Aprender uma música fica mais simples quando você divide o trabalho em partes pequenas e define o que ouvir em cada uma.',
    sections: [
      { heading: '1. Faça um mapa da peça', explanation: 'Identifique seções, repetições, mudanças de ritmo e trechos que parecem mais difíceis antes de começar a repetir.', example: 'Marque introdução, tema e final; destaque compassos com mudança de posição.' },
      { heading: '2. Estude mãos separadas', explanation: 'Resolva notas, digitação e ritmo de cada mão isoladamente. Depois junte apenas uma frase ou poucos compassos.', example: 'Toque quatro compassos com a direita; em seguida, o mesmo trecho com a esquerda.' },
      { heading: '3. Conecte as seções', explanation: 'Pratique especialmente o último compasso de uma seção junto com o primeiro da próxima. Assim, a música não vira uma sequência de fragmentos.', example: 'Repita a transição entre tema e refrão três vezes sem parar.' }
    ],
    takeaway: 'Dividir a música ajuda a aprender; praticar transições ajuda a tocá-la inteira.',
    visual: 'hands-together'
  },
  arpejos: {
    introduction: 'Arpejo é tocar separadamente as notas de um acorde, em vez de pressioná-las ao mesmo tempo.',
    sections: [
      { heading: '1. Identifique as notas do acorde', explanation: 'Antes de mover a mão, saiba quais notas formam o acorde e em que ordem serão tocadas.', example: 'Arpejo de Dó maior: Dó–Mi–Sol–Dó.' },
      { heading: '2. Planeje a passagem do polegar', explanation: 'A digitação depende da direção e do acorde. Faça a passagem sem torcer o punho e sem acentuar demais uma nota.', example: 'Pratique lentamente a mão direita subindo Dó–Mi–Sol–Dó e voltando.' },
      { heading: '3. Uniformize o som', explanation: 'Mantenha distância e volume parecidos entre as notas. Aumente a velocidade só quando o movimento estiver confortável.', example: 'Use metrônomo e toque quatro notas por clique apenas quando cada nota estiver igual.' }
    ],
    takeaway: 'Arpejo transforma as notas de um acorde em movimento melódico.',
    visual: 'arpeggio'
  },
  'leitura-primeira-vista': {
    introduction: 'Leitura à primeira vista é tocar uma partitura nova mantendo o fluxo. O objetivo inicial é continuar no tempo, mesmo que o andamento seja lento.',
    sections: [
      { heading: '1. Faça uma leitura silenciosa', explanation: 'Observe clave, tonalidade, compasso, ritmo e padrões repetidos antes de tocar. Isso reduz surpresas durante a execução.', example: 'Diga em voz alta a sequência rítmica do primeiro compasso.' },
      { heading: '2. Olhe um pouco à frente', explanation: 'Enquanto toca uma nota, tente reconhecer o próximo grupo. Ler padrões e intervalos costuma ser mais eficiente do que olhar cada tecla por vez.', example: 'Procure escalas, acordes quebrados e movimentos conjuntos.' },
      { heading: '3. Não recomece a cada erro', explanation: 'Escolha um andamento em que seja possível manter o pulso. Uma nota errada não precisa interromper a leitura.', example: 'Toque um trecho curto uma vez sem parar e só depois revise os erros.' }
    ],
    takeaway: 'Na primeira leitura, priorize continuidade, pulso e reconhecimento de padrões.',
    visual: 'treble-clef'
  },
  dinamica: {
    introduction: 'Dinâmica é a variação de intensidade do som. Articulação descreve como as notas são conectadas ou separadas.',
    sections: [
      { heading: '1. Compare piano e forte', explanation: 'Piano indica som suave e forte indica som intenso. Controle a força de cada tecla sem enrijecer a mão.', example: 'Toque uma escala primeiro suave, depois forte, mantendo o mesmo andamento.' },
      { heading: '2. Pratique legato e staccato', explanation: 'No legato, as notas se conectam. No staccato, são curtas e separadas. O gesto deve ser pequeno e controlado.', example: 'Toque cinco notas ligadas e depois as mesmas notas destacadas.' },
      { heading: '3. Modele uma frase', explanation: 'Dinâmicas ajudam a mostrar direção musical: uma frase pode crescer, chegar a um ponto alto e relaxar.', example: 'Escolha quatro notas e faça um crescendo até a terceira, diminuindo na última.' }
    ],
    takeaway: 'Contraste controlado e intencional comunica a frase sem sacrificar o relaxamento.',
    visual: 'dynamics'
  },
  interpretacao: {
    introduction: 'Interpretar é tomar decisões conscientes sobre fraseado, caráter, dinâmica, articulação e direção musical, respeitando a partitura.',
    sections: [
      { heading: '1. Entenda a estrutura', explanation: 'Identifique frases, repetições, pontos de repouso e momentos de tensão. A estrutura ajuda a escolher onde a música respira.', example: 'Marque o início e o final de cada frase em uma melodia curta.' },
      { heading: '2. Escolha uma intenção', explanation: 'Defina uma ideia simples para orientar a execução, como leve, cantabile, dançante ou solene.', example: 'Toque a mesma frase como pergunta e depois como resposta.' },
      { heading: '3. Grave e avalie', explanation: 'Uma gravação ajuda a perceber equilíbrio entre as mãos e se a intenção escolhida realmente aparece no som.', example: 'Grave duas versões e anote uma diferença que deseja melhorar.' }
    ],
    takeaway: 'A interpretação nasce de escuta, intenção e decisões musicais; não de tocar mais forte.',
    visual: 'dynamics'
  },
  'escalas-menores': {
    introduction: 'Há três formas comuns de escala menor. Todas partem de uma sonoridade menor, mas mudam alguns graus conforme a função musical.',
    sections: [
      { heading: '1. Menor natural', explanation: 'A escala menor natural segue uma sequência própria de tons e semitons e compartilha notas com sua relativa maior.', example: 'Lá menor natural usa as teclas brancas: Lá–Si–Dó–Ré–Mi–Fá–Sol–Lá.' },
      { heading: '2. Menor harmônica', explanation: 'Na menor harmônica, o sétimo grau sobe um semitom para criar uma sensível que conduz à tônica.', example: 'Em Lá menor harmônica, Sol vira Sol sustenido.' },
      { heading: '3. Menor melódica', explanation: 'Na forma clássica, o sexto e o sétimo graus sobem na ascensão e retornam à forma natural na descida. Outros estilos usam convenções diferentes.', example: 'Compare Lá menor natural e harmônica, dizendo em voz alta quais notas mudaram.' }
    ],
    takeaway: 'Ao estudar uma escala menor, diga qual forma está tocando e quais graus foram alterados.',
    visual: 'major-scale'
  },
  acompanhamento: {
    introduction: 'Acompanhamento sustenta a melodia com baixo, acordes, ritmo e condução de vozes. O padrão deve servir à música e não competir com quem canta ou toca a melodia.',
    sections: [
      { heading: '1. Separe baixo e acorde', explanation: 'A mão esquerda pode alternar uma nota grave com um acorde mais agudo. Primeiro aprenda o movimento sem ritmo complexo.', example: 'Em Dó maior, toque Dó grave e depois o acorde Dó–Mi–Sol.' },
      { heading: '2. Mantenha o pulso', explanation: 'O padrão rítmico precisa ser estável para que a melodia tenha apoio. Comece com poucas notas por compasso.', example: 'Em 4/4, toque baixo no tempo 1 e acorde nos tempos 2, 3 e 4.' },
      { heading: '3. Conduza as vozes', explanation: 'Ao mudar de acorde, procure manter notas comuns e mover as outras pelo caminho mais curto.', example: 'Alterne Dó maior e Lá menor observando que Dó e Mi permanecem em ambos.' }
    ],
    takeaway: 'Um bom acompanhamento é estável, claro e deixa espaço para a melodia.',
    visual: 'hands-together'
  },
  inversoes: {
    introduction: 'Inverter um acorde significa colocar outra nota do acorde no baixo, mantendo as mesmas notas. Isso cria posições diferentes e facilita transições.',
    sections: [
      { heading: '1. Posição fundamental', explanation: 'A fundamental é a nota mais grave. Em uma tríade, as notas aparecem como 1–3–5.', example: 'Dó maior: Dó–Mi–Sol.' },
      { heading: '2. Primeira e segunda inversões', explanation: 'Na primeira inversão, a terça fica no baixo; na segunda, a quinta fica no baixo.', example: 'Dó maior: Mi–Sol–Dó e Sol–Dó–Mi.' },
      { heading: '3. Use para aproximar acordes', explanation: 'Escolha a inversão que exige menos deslocamento entre um acorde e o seguinte. Compare o som e o movimento das mãos.', example: 'Passe de Dó maior para Fá maior escolhendo posições próximas, sem saltar desnecessariamente.' }
    ],
    takeaway: 'As inversões mudam a nota do baixo e a disposição do acorde, não sua identidade.',
    visual: 'triad'
  },
  pentatonica: {
    introduction: 'A escala pentatônica tem cinco notas por oitava. Sua forma reduzida é útil para criar melodias e improvisar com material limitado.',
    sections: [
      { heading: '1. Toque a pentatônica menor', explanation: 'Na pentatônica menor, a sequência de graus é 1, bemol 3, 4, 5 e bemol 7.', example: 'Lá menor pentatônica: Lá–Dó–Ré–Mi–Sol.' },
      { heading: '2. Crie motivos curtos', explanation: 'Improvisação não é apenas tocar a escala para cima e para baixo. Use poucas notas e repita uma ideia com pequenas mudanças.', example: 'Crie uma frase de três notas, repita-a começando em outra nota e deixe uma pausa.' },
      { heading: '3. Escute a harmonia', explanation: 'A mesma escala pode soar diferente conforme o acorde de acompanhamento. Faça frases curtas e ouça como cada nota repousa ou cria tensão.', example: 'Improvise quatro compassos usando apenas Lá, Dó, Ré, Mi e Sol.' }
    ],
    takeaway: 'Use poucas notas com intenção rítmica, pausas e variação de motivos.',
    visual: 'major-scale'
  },
  'harmonia-funcional': {
    introduction: 'Harmonia funcional descreve como os acordes criam estabilidade, afastamento e retorno dentro de uma tonalidade.',
    sections: [
      { heading: '1. Reconheça a tônica', explanation: 'A tônica costuma soar como ponto de repouso. Identificar esse centro ajuda a entender para onde a progressão se dirige.', example: 'Em Dó maior, Dó maior costuma funcionar como centro tonal.' },
      { heading: '2. Distinga as funções', explanation: 'Tônica estabiliza, subdominante prepara movimento e dominante cria expectativa de retorno à tônica.', example: 'Em Dó maior, Fá pode preparar Sol, e Sol7 pode resolver em Dó.' },
      { heading: '3. Analise pelo contexto', explanation: 'A função não depende apenas do nome do acorde; observe sua posição, notas e direção na progressão.', example: 'Toque Fá–Sol7–Dó e cante a sensação de preparação e resolução.' }
    ],
    takeaway: 'Ouça o caminho harmônico: repouso, preparação, tensão e resolução.',
    visual: 'triad'
  },
  improvisacao: {
    introduction: 'Improvisar é criar música em tempo real. Ideias simples, bem desenvolvidas e conectadas ao pulso costumam funcionar melhor que muitas notas sem direção.',
    sections: [
      { heading: '1. Comece com uma pergunta', explanation: 'Crie um motivo curto, deixe espaço e responda com uma variação. O silêncio também faz parte da frase.', example: 'Toque uma ideia de duas batidas e responda com ritmo parecido, mudando o final.' },
      { heading: '2. Desenvolva o motivo', explanation: 'Repita, mude o ritmo, altere a direção ou termine em outra nota. Assim, a improvisação ganha unidade.', example: 'Repita um motivo uma nota acima e depois finalize na tônica.' },
      { heading: '3. Escute o acompanhamento', explanation: 'As notas fortes do acorde são referências seguras; outras notas podem criar tensão que pede resolução.', example: 'Improvise sobre Dó maior e tente terminar cada frase em Dó, Mi ou Sol.' }
    ],
    takeaway: 'Construa frases com motivo, repetição, contraste, pausa e resolução.',
    visual: 'major-scale'
  },
  'bossa-nova': {
    introduction: 'Bossa nova e samba combinam síncope, balanço e condução harmônica. O piano pode sugerir o violão sem copiar mecanicamente cada padrão.',
    sections: [
      { heading: '1. Internalize o pulso', explanation: 'Sinta a subdivisão e o balanço antes de acrescentar acordes. Comece marcando o pulso de forma estável.', example: 'Conte quatro tempos e bata um padrão sincopado simples com as mãos.' },
      { heading: '2. Separe baixo e acorde', explanation: 'Alterne notas graves e acordes em registros diferentes. Mantenha o baixo claro e os acordes leves.', example: 'Toque a fundamental no primeiro tempo e um acorde curto em uma subdivisão seguinte.' },
      { heading: '3. Use tensões com intenção', explanation: 'Notas como 7ª e 9ª dão cor, mas precisam combinar com a harmonia e conduzir bem para o acorde seguinte.', example: 'Compare uma tríade simples com um acorde de sétima e nona sobre a mesma fundamental.' }
    ],
    takeaway: 'Primeiro firme o balanço e a clareza; depois acrescente síncopes e tensões.',
    visual: 'rhythm'
  },
  'jazz-basico': {
    introduction: 'Uma entrada no jazz pode começar por progressões II–V–I, acordes com sétima, pulso de swing e frases curtas.',
    sections: [
      { heading: '1. Toque o II–V–I', explanation: 'A progressão II–V–I conecta preparação, dominante e resolução. Aprenda primeiro os acordes e as fundamentais.', example: 'Em Dó maior: Ré menor 7, Sol 7 e Dó maior 7.' },
      { heading: '2. Enxugue os voicings', explanation: 'Voicings simples podem omitir notas duplicadas e priorizar terça e sétima, que deixam clara a qualidade do acorde.', example: 'Toque Fá e Dó no acorde G7 e depois mova Si e Mi no Cmaj7.' },
      { heading: '3. Desenvolva o swing', explanation: 'Swing é uma sensação rítmica, não uma divisão matemática rígida. Escute referências e pratique em andamento confortável.', example: 'Marque o pulso e toque uma frase curta com notas leves nas subdivisões.' }
    ],
    takeaway: 'Priorize ouvir a progressão, conduzir vozes com suavidade e manter o pulso.',
    visual: 'triad'
  },
  'repertorio-avancado': {
    introduction: 'Preparar uma obra avançada exige planejamento técnico e musical. O estudo deve identificar problemas específicos e medir o progresso por trechos.',
    sections: [
      { heading: '1. Analise antes de repetir', explanation: 'Mapeie forma, tonalidades, padrões recorrentes, saltos, ritmos e pontos de maior exigência.', example: 'Marque as seções A–B–A e destaque transições que precisam de estudo separado.' },
      { heading: '2. Isole dificuldades', explanation: 'Reduza o trecho, o andamento ou a quantidade de mãos para trabalhar a causa do erro, não apenas repetir o resultado.', example: 'Pratique duas batidas antes e depois de uma mudança de posição.' },
      { heading: '3. Integre interpretação', explanation: 'Depois de estabilizar notas e ritmo, planeje dinâmica, articulação, fraseado e recuperação de memória.', example: 'Grave uma passagem e confira se o clímax aparece sem acelerar.' }
    ],
    takeaway: 'Prática deliberada combina diagnóstico, objetivo específico, repetição consciente e escuta.',
    visual: 'hands-together'
  }
};
