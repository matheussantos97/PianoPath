import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useSQLiteContext } from 'expo-sqlite';
import PianoKeyboard from '../components/PianoKeyboard';
import StaffNote from '../components/StaffNote';
import StaffReference from '../components/StaffReference';
import {
  createLevelRound,
  createFreeRound,
  formatNoteName,
  FreeQuestion,
  IntervalQuality,
  NoteQuestion,
  noteFromMidi,
  quizLevels,
  quizModules,
} from '../data/noteQuiz';
import {
  getLegacyQuizProgress,
  getQuizProgress,
  QuizLevelProgress,
  recordQuizAttempt,
} from '../lib/database';

const colors = {
  bg: '#0E1016',
  surface: '#171A23',
  surface2: '#202431',
  purple: '#8B7CF6',
  blue: '#62A8FF',
  gold: '#F3C969',
  text: '#F6F7FB',
  muted: '#A9AFC0',
  green: '#62CFA8',
  red: '#F48A98',
};

type ScreenPhase = 'levels' | 'training' | 'quiz' | 'result';
type GameMode = 'level' | 'free';
type Feedback = { kind: 'correct' | 'incorrect'; message: string };

function Card({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

function BackButton({ onPress, label = 'Voltar' }: { onPress: () => void; label?: string }) {
  return (
    <Pressable onPress={onPress} style={styles.backButton}>
      <Ionicons name="chevron-back" size={22} color={colors.text} />
      <Text style={styles.backText}>{label}</Text>
    </Pressable>
  );
}

function MysteryKey({ note }: { note: NoteQuestion }) {
  const isBlack = note.accidental !== 'natural';
  return (
    <View style={styles.mysteryWrap}>
      <Text style={styles.eyebrow}>TECLA TOCADA</Text>
      <View style={[styles.mysteryKey, isBlack && styles.mysteryBlack]}>
        <Ionicons name="musical-note" size={28} color={isBlack ? colors.gold : colors.purple} />
        <Text style={[styles.mysteryLabel, isBlack && { color: colors.text }]}>?</Text>
      </View>
      <Text style={styles.cardSub}>Ouça o som e escolha o nome da nota.</Text>
    </View>
  );
}

export default function NoteQuizScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const db = useSQLiteContext();
  const player = useAudioPlayer(require('../../assets/piano-c5.wav'));
  const chordPlayerOne = useAudioPlayer(require('../../assets/piano-c5.wav'));
  const chordPlayerTwo = useAudioPlayer(require('../../assets/piano-c5.wav'));
  const chordPlayerThree = useAudioPlayer(require('../../assets/piano-c5.wav'));
  const chordPlayers = [chordPlayerOne, chordPlayerTwo, chordPlayerThree];
  const [phase, setPhase] = useState<ScreenPhase>('levels');
  const [mode, setMode] = useState<GameMode>('level');
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [freeLevelSelection, setFreeLevelSelection] = useState<number | 'all'>('all');
  const [expandedQuizModule, setExpandedQuizModule] = useState(1);
  const [progress, setProgress] = useState<QuizLevelProgress[]>(() => getQuizProgress(db));
  const [legacyProgress] = useState<QuizLevelProgress[]>(() => getLegacyQuizProgress(db));
  const [round, setRound] = useState<FreeQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scaleNoteIndex, setScaleNoteIndex] = useState(0);
  const [questionHadMistake, setQuestionHadMistake] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [answered, setAnswered] = useState(false);
  const [selectedMidi, setSelectedMidi] = useState<number>();
  const [selectedInterval, setSelectedInterval] = useState<IntervalQuality>();
  const [highlightedMidi, setHighlightedMidi] = useState<number>();
  const [chordNotesPlayed, setChordNotesPlayed] = useState<number[]>([]);
  const [newlyUnlocked, setNewlyUnlocked] = useState(false);

  const selectedLevel = quizLevels.find((level) => level.id === selectedLevelId)!;
  const freeMaxLevel = freeLevelSelection === 'all' ? quizLevels.length : freeLevelSelection;
  const currentQuestion = round[questionIndex];
  const currentProgress = progress.find((item) => item.level === selectedLevelId);
  const passScore = Math.ceil(selectedLevel.questionCount * 0.8);

  useEffect(() => {
    player.volume = 0.72;
    player.shouldCorrectPitch = false;
    chordPlayers.forEach((chordPlayer) => { chordPlayer.volume = 0.65; });
    chordPlayers.forEach((chordPlayer) => { chordPlayer.shouldCorrectPitch = false; });
    void setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
    }).catch(() => {
      Alert.alert('Áudio indisponível', 'Verifique as configurações de som do dispositivo e tente novamente.');
    });
  }, [player, chordPlayerOne, chordPlayerTwo, chordPlayerThree]);

  const playNote = async (midi: number) => {
    try {
      player.setPlaybackRate(2 ** ((midi - 72) / 12));
      player.pause();
      await player.seekTo(0);
      player.play();
    } catch {
      Alert.alert('Não foi possível tocar a nota', 'Feche e abra o desafio novamente. Se o problema continuar, atualize o aplicativo.');
    }
  };

  const playInterval = async (notes: [NoteQuestion, NoteQuestion]) => {
    await playNote(notes[0].midi);
    await new Promise((resolve) => setTimeout(resolve, 550));
    await playNote(notes[1].midi);
  };

  const playChord = async (notes: NoteQuestion[]) => {
    try {
      await Promise.all(notes.map(async (note, index) => {
        const chordPlayer = chordPlayers[index];
        chordPlayer.setPlaybackRate(2 ** ((note.midi - 72) / 12));
        chordPlayer.pause();
        await chordPlayer.seekTo(0);
      }));
      chordPlayers.slice(0, notes.length).forEach((chordPlayer) => chordPlayer.play());
    } catch {
      Alert.alert('Não foi possível tocar o acorde', 'Tente tocar o acorde novamente.');
    }
  };

  const isLevelUnlocked = (levelId: number) =>
    levelId === 1 || progress.some((item) => item.level === levelId - 1 && item.passed === 1);

  const startLevelTraining = (levelId: number) => {
    if (!isLevelUnlocked(levelId)) return;
    setSelectedLevelId(levelId);
    setMode('level');
    setPhase('training');
  };

  const startLevelRound = () => {
    resetRound(createLevelRound(selectedLevel), 'level');
  };

  const startFreeRound = () => {
    setSelectedLevelId(freeMaxLevel);
    resetRound(createFreeRound(freeMaxLevel), 'free');
  };

  const resetRound = (questions: FreeQuestion[], selectedMode: GameMode) => {
    setMode(selectedMode);
    setRound(questions);
    setQuestionIndex(0);
    setScaleNoteIndex(0);
    setQuestionHadMistake(false);
    setScore(0);
    setFeedback(null);
    setAnswered(false);
    setSelectedMidi(undefined);
    setSelectedInterval(undefined);
    setHighlightedMidi(undefined);
    setChordNotesPlayed([]);
    setNewlyUnlocked(false);
    setPhase('quiz');
  };

  const answerNote = (question: NoteQuestion, midi: number) => {
    if (answered) return;
    const isCorrect = midi === question.midi;
    const chosen = noteFromMidi(midi);
    setSelectedMidi(midi);
    setHighlightedMidi(question.midi);
    setAnswered(true);
    setFeedback({
      kind: isCorrect ? 'correct' : 'incorrect',
      message: isCorrect
        ? `Correto! ${formatNoteName(question)}.`
        : `Você tocou ${formatNoteName(chosen)}. A nota da partitura é ${formatNoteName(question)}.`,
    });
    if (isCorrect) setScore((value) => value + 1);
  };

  const handleKeyboardPress = (midi: number) => {
    void playNote(midi);
    if (phase !== 'quiz' || !currentQuestion) return;

    if (currentQuestion.type === 'staff') {
      if (!answered) answerNote(currentQuestion.note, midi);
      return;
    }
    if (currentQuestion.type === 'identify-key') {
      setSelectedMidi(midi);
      return;
    }
    if (currentQuestion.type === 'identify-interval') return;
    if (answered) return;

    setSelectedMidi(midi);
    if (currentQuestion.type === 'play-scale' && !answered) {
      const expected = currentQuestion.notes[scaleNoteIndex];
      const isCorrect = midi === expected.midi;
      setHighlightedMidi(expected.midi);
      if (!isCorrect) setQuestionHadMistake(true);
      setFeedback({
        kind: isCorrect ? 'correct' : 'incorrect',
        message: isCorrect
          ? `Nota ${scaleNoteIndex + 1} de ${currentQuestion.notes.length} correta.`
          : `Essa tecla é ${formatNoteName(noteFromMidi(midi))}. Agora a escala pede ${formatNoteName(expected)}.`,
      });
      if (isCorrect) {
        const nextIndex = scaleNoteIndex + 1;
        setScaleNoteIndex(nextIndex);
        if (nextIndex === currentQuestion.notes.length) {
          setAnswered(true);
          if (!questionHadMistake) setScore((value) => value + 1);
          setFeedback({
            kind: questionHadMistake ? 'incorrect' : 'correct',
            message: questionHadMistake
              ? `Escala de ${currentQuestion.scaleName} concluída, mas houve erros.`
              : `Escala de ${currentQuestion.scaleName} completa!`,
          });
        }
      }
      return;
    }
    if (currentQuestion.type === 'play-chord' && !answered) {
      const isChordTone = currentQuestion.notes.some((note) => note.midi === midi);
      if (!isChordTone) {
        setQuestionHadMistake(true);
        setFeedback({
          kind: 'incorrect',
          message: `${formatNoteName(noteFromMidi(midi))} não faz parte de ${currentQuestion.chordName}. Tente outra tecla.`,
        });
        return;
      }
      if (chordNotesPlayed.includes(midi)) {
        setQuestionHadMistake(true);
        setFeedback({ kind: 'incorrect', message: 'Essa nota já foi escolhida. Complete o acorde com outra tecla.' });
        return;
      }

      const nextNotes = [...chordNotesPlayed, midi];
      setChordNotesPlayed(nextNotes);
      setHighlightedMidi(midi);
      if (nextNotes.length === currentQuestion.notes.length) {
        setAnswered(true);
        if (!questionHadMistake) setScore((value) => value + 1);
        setFeedback({
          kind: questionHadMistake ? 'incorrect' : 'correct',
          message: questionHadMistake
            ? `Acorde de ${currentQuestion.chordName} montado, mas houve erros.`
            : `Acorde de ${currentQuestion.chordName} correto!`,
        });
        void playChord(currentQuestion.notes);
      } else {
        setFeedback({
          kind: 'correct',
          message: `Nota do acorde correta: ${nextNotes.length} de ${currentQuestion.notes.length}.`,
        });
      }
    }
  };

  const answerChoice = (note: NoteQuestion) => {
    if (!currentQuestion || currentQuestion.type !== 'identify-key' || answered) return;
    answerNote(currentQuestion.note, note.midi);
  };

  const answerInterval = (interval: IntervalQuality) => {
    if (!currentQuestion || currentQuestion.type !== 'identify-interval' || answered) return;
    const isCorrect = interval === currentQuestion.interval;
    setSelectedInterval(interval);
    setAnswered(true);
    setFeedback({
      kind: isCorrect ? 'correct' : 'incorrect',
      message: isCorrect
        ? `Isso! A distância é de ${currentQuestion.interval.toLowerCase()}.`
        : `A distância correta é de ${currentQuestion.interval.toLowerCase()}.`,
    });
    if (isCorrect) setScore((value) => value + 1);
  };

  const nextQuestion = () => {
    if (questionIndex + 1 < round.length) {
      setQuestionIndex((value) => value + 1);
      setScaleNoteIndex(0);
      setQuestionHadMistake(false);
      setFeedback(null);
      setAnswered(false);
      setSelectedMidi(undefined);
      setSelectedInterval(undefined);
      setHighlightedMidi(undefined);
      setChordNotesPlayed([]);
      return;
    }

    if (mode === 'level') {
      const unlockedBefore = progress.some((item) => item.level === selectedLevelId && item.passed === 1);
      const passed = score >= passScore;
      recordQuizAttempt(db, selectedLevelId, score, passed);
      setProgress(getQuizProgress(db));
      setNewlyUnlocked(passed && !unlockedBefore);
    }
    setPhase('result');
  };

  const beginAgain = () => {
    if (mode === 'level') {
      setPhase('training');
    } else {
      startFreeRound();
    }
  };

  const returnToLevels = () => {
    setProgress(getQuizProgress(db));
    setPhase('levels');
  };

  if (phase === 'training') {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <BackButton onPress={returnToLevels} label="Níveis" />
        <Text style={styles.eyebrow}>TREINAMENTO • NÍVEL {selectedLevel.id}</Text>
        <Text style={styles.title}>{selectedLevel.title}</Text>
        <Text style={styles.lead}>{selectedLevel.subtitle}</Text>
        <Card>
          <Text style={styles.cardTitle}>
            {selectedLevel.exampleNotes ? 'Compare as duas notas' : selectedLevel.id === 1 ? 'Encontre a tecla' : 'Exemplo na pauta'}
          </Text>
          {selectedLevel.exampleNotes ? (
            <StaffReference title="Distância entre as notas" notes={selectedLevel.exampleNotes} />
          ) : selectedLevel.id === 1 ? (
            <PianoKeyboard onKeyPress={(midi) => void playNote(midi)} correctMidi={selectedLevel.example.midi} />
          ) : (
            <StaffNote note={selectedLevel.example} showName />
          )}
          <Text style={styles.cardSub}>
            {selectedLevel.exampleNotes
              ? 'Compare as alturas das duas notas; no teste, você também vai ouvi-las.'
              : selectedLevel.id === 1
                ? 'Use os grupos de teclas pretas como guia, toque para ouvir e encontre a nota destacada.'
                : 'Use esta nota como referência visual para o exercício do nível.'}
          </Text>
        </Card>
        {(selectedLevel.id === 2 || selectedLevel.id === 3) && (
          <Card>
            <Text style={styles.cardTitle}>{selectedLevel.id === 2 ? 'Notas nas linhas' : 'Espaços e linha suplementar'}</Text>
            <StaffReference
              title={selectedLevel.id === 2 ? 'Mi, Sol, Si, Ré e Fá' : 'Dó central e notas entre as linhas'}
              notes={selectedLevel.questions}
            />
          </Card>
        )}
        {selectedLevel.training.map((point, index) => (
          <Card key={point.title}>
            <View style={styles.trainingHeading}>
              <View style={styles.numberBadge}><Text style={styles.numberText}>{index + 1}</Text></View>
              <Text style={styles.cardTitle}>{point.title}</Text>
            </View>
            <Text style={styles.lessonText}>{point.explanation}</Text>
          </Card>
        ))}
        <Card>
          <Text style={styles.cardTitle}>Como será o teste</Text>
          <Text style={styles.lessonText}>{selectedLevel.testDescription}</Text>
          <Text style={styles.cardSub}>São {selectedLevel.questionCount} questões. Acerte pelo menos {passScore} ({Math.ceil((passScore / selectedLevel.questionCount) * 100)}%) para liberar o próximo nível.</Text>
        </Card>
        <Pressable style={styles.primaryButton} onPress={startLevelRound}>
          <Text style={styles.primaryButtonText}>Começar nível {selectedLevel.id}</Text>
          <Ionicons name="arrow-forward" size={18} color={colors.text} />
        </Pressable>
      </ScrollView>
    );
  }

  if (phase === 'quiz' && currentQuestion) {
    const scoreTarget = mode === 'level' ? selectedLevel.questionCount : round.length;
    const questionTitle = currentQuestion.type === 'staff'
      ? 'Qual nota está escrita?'
      : currentQuestion.type === 'identify-key'
        ? 'Esta tecla corresponde a qual nota?'
        : currentQuestion.type === 'identify-interval'
          ? 'Tom ou semitom?'
          : currentQuestion.type === 'play-scale'
            ? `Toque a escala de ${currentQuestion.scaleName}`
            : `Monte o acorde de ${currentQuestion.chordName}`;

    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <BackButton onPress={returnToLevels} label="Sair do desafio" />
        <View style={styles.quizTopline}>
          <View>
            <Text style={styles.eyebrow}>{mode === 'free' ? 'MODO LIVRE' : `NÍVEL ${selectedLevelId}`}</Text>
            <Text style={styles.cardSub}>Questão {questionIndex + 1} de {scoreTarget}</Text>
          </View>
          <View style={styles.scorePill}>
            <Ionicons name="checkmark-circle" size={16} color={colors.green} />
            <Text style={styles.scoreText}>{score}</Text>
          </View>
        </View>

        <Card>
          {mode === 'free' && <Text style={styles.levelTag}>NÍVEL {currentQuestion.level}</Text>}
          <Text style={styles.questionTitle}>{questionTitle}</Text>
          {currentQuestion.type === 'staff' && (
            <>
              {currentQuestion.note.context && <Text style={styles.contextLabel}>Escala: {currentQuestion.note.context}</Text>}
              <StaffNote note={currentQuestion.note} />
            </>
          )}
          {currentQuestion.type === 'identify-key' && (
            <>
              <MysteryKey note={currentQuestion.note} />
              <Pressable style={styles.listenButton} onPress={() => void playNote(currentQuestion.note.midi)}>
                <Ionicons name="volume-high" size={18} color={colors.text} />
                <Text style={styles.buttonText}>Ouvir tecla novamente</Text>
              </Pressable>
              <View style={styles.choiceGrid}>
                {currentQuestion.options.map((option) => (
                  <Pressable
                    key={`${option.midi}-${option.letter}-${option.accidental}`}
                    style={[
                      styles.choiceButton,
                      answered && option.midi === currentQuestion.note.midi && styles.correctChoice,
                      answered && option.midi === selectedMidi && selectedMidi !== currentQuestion.note.midi && styles.wrongChoice,
                    ]}
                    onPress={() => answerChoice(option)}
                    disabled={answered}
                  >
                    <Text style={styles.choiceText}>{formatNoteName(option)}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}
          {currentQuestion.type === 'identify-interval' && (
            <>
              <StaffReference title="Compare as alturas" notes={currentQuestion.notes} />
              <Pressable style={styles.listenButton} onPress={() => void playInterval(currentQuestion.notes)}>
                <Ionicons name="volume-high" size={18} color={colors.text} />
                <Text style={styles.buttonText}>Ouvir as duas notas</Text>
              </Pressable>
              <View style={styles.choiceGrid}>
                {(['Semitom', 'Tom'] as const).map((interval) => (
                  <Pressable
                    key={interval}
                    style={[
                      styles.choiceButton,
                      answered && interval === currentQuestion.interval && styles.correctChoice,
                      answered && interval === selectedInterval && selectedInterval !== currentQuestion.interval && styles.wrongChoice,
                    ]}
                    onPress={() => answerInterval(interval)}
                    disabled={answered}
                  >
                    <Text style={styles.choiceText}>{interval}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}
          {currentQuestion.type === 'play-scale' && (
            <View style={styles.scaleTask}>
              <Text style={styles.scaleCounter}>{scaleNoteIndex}/{currentQuestion.notes.length}</Text>
              <Text style={styles.cardSub}>Toque a escala subindo uma oitava. Siga a fórmula ensinada e escute cada nota.</Text>
            </View>
          )}
          {currentQuestion.type === 'play-chord' && (
            <View style={styles.scaleTask}>
              <Text style={styles.scaleCounter}>{chordNotesPlayed.length}/{currentQuestion.notes.length}</Text>
              <Text style={styles.cardSub}>Toque as três notas do acorde, uma de cada vez, em qualquer ordem.</Text>
              <Text style={styles.chordNotes}>
                {chordNotesPlayed.map((midi) => formatNoteName(noteFromMidi(midi))).join('  •  ') || 'Toque a primeira nota'}
              </Text>
            </View>
          )}
        </Card>

        {feedback && (
          <View style={[styles.feedbackBox, feedback.kind === 'correct' ? styles.feedbackCorrect : styles.feedbackWrong]}>
            <Ionicons
              name={feedback.kind === 'correct' ? 'checkmark-circle' : 'close-circle'}
              size={21}
              color={feedback.kind === 'correct' ? colors.green : colors.red}
            />
            <Text style={styles.feedbackText}>{feedback.message}</Text>
          </View>
        )}

        {(currentQuestion.type === 'staff' || currentQuestion.type === 'play-scale' || currentQuestion.type === 'play-chord') && (
          <Card>
            <View style={styles.keyboardHeading}>
              <Text style={styles.cardTitle}>Teclado • duas oitavas</Text>
              {(currentQuestion.type === 'play-scale' || currentQuestion.type === 'play-chord') && (
                <Text style={styles.miniLabel}>
                  {currentQuestion.type === 'play-scale' ? scaleNoteIndex + 1 : chordNotesPlayed.length + 1} de {currentQuestion.notes.length}
                </Text>
              )}
            </View>
            <Text style={styles.cardSub}>Deslize para os lados para acessar as teclas. Toque para ouvir.</Text>
            <PianoKeyboard
              onKeyPress={handleKeyboardPress}
              correctMidi={highlightedMidi}
              correctMidis={currentQuestion.type === 'play-chord' ? chordNotesPlayed : undefined}
              selectedMidi={selectedMidi}
            />
          </Card>
        )}

        {currentQuestion.type === 'identify-key' && (
          <Card>
            <Text style={styles.cardTitle}>Teclado de referência</Text>
            <Text style={styles.cardSub}>Explore as teclas para comparar o som; escolha o nome acima.</Text>
            <PianoKeyboard onKeyPress={handleKeyboardPress} />
          </Card>
        )}

        {answered && (
          <Pressable style={styles.primaryButton} onPress={nextQuestion}>
            <Text style={styles.primaryButtonText}>{questionIndex + 1 === round.length ? 'Ver resultado' : 'Próxima questão'}</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.text} />
          </Pressable>
        )}
      </ScrollView>
    );
  }

  if (phase === 'result') {
    const passed = mode === 'level' && score >= passScore;
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <BackButton onPress={returnToLevels} label="Níveis" />
        <View style={styles.resultIcon}>
          <Ionicons name={passed || mode === 'free' ? 'trophy' : 'refresh'} size={42} color={passed ? colors.gold : colors.purple} />
        </View>
        <Text style={styles.title}>{mode === 'free' ? 'Rodada concluída!' : passed ? 'Nível concluído!' : 'Continue praticando'}</Text>
        <Card>
          <Text style={styles.resultScore}>{score}/{round.length}</Text>
          <Text style={styles.cardSub}>respostas corretas</Text>
          {mode === 'level' && (
            <Text style={[styles.lessonText, { marginTop: 12 }]}>
              {passed
                ? newlyUnlocked
                  ? selectedLevelId < quizLevels.length
                    ? `Você liberou o nível ${selectedLevelId + 1}!`
                    : 'Você concluiu todos os níveis disponíveis!'
                  : 'Você atingiu a pontuação necessária. Pode avançar ou refazer o nível.'
                : `Você precisa de ${passScore} acertos para passar. Releia o treinamento e tente novamente.`}
            </Text>
          )}
          {mode === 'free' && <Text style={[styles.lessonText, { marginTop: 12 }]}>A rodada misturou desafios até o nível {freeMaxLevel}. Seu resultado livre não altera o desbloqueio dos níveis.</Text>}
        </Card>
        {mode === 'level' && currentProgress && (
          <Card>
            <Text style={styles.cardTitle}>Seu melhor resultado</Text>
            <Text style={styles.cardSub}>{currentProgress.best_score}/{selectedLevel.questionCount} • {currentProgress.attempts} tentativa(s)</Text>
          </Card>
        )}
        <Pressable style={styles.primaryButton} onPress={beginAgain}>
          <Text style={styles.primaryButtonText}>{mode === 'free' ? 'Outra rodada aleatória' : 'Rever treinamento e tentar novamente'}</Text>
          <Ionicons name="refresh" size={18} color={colors.text} />
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={returnToLevels}>
          <Text style={styles.buttonText}>Voltar aos níveis</Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <BackButton onPress={navigation.goBack} />
      <Text style={styles.eyebrow}>TREINO INTERATIVO</Text>
      <Text style={styles.title}>Desafio musical</Text>
      <Text style={styles.lead}>Leia notas, reconheça sons, toque escalas e monte acordes.</Text>

      <Card>
        <View style={styles.quizTopline}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Modo livre</Text>
            <Text style={styles.cardSub}>Misture partitura, reconhecimento de teclas, escalas e acordes.</Text>
          </View>
          <Ionicons name="shuffle" size={24} color={colors.purple} />
        </View>
        <Text style={styles.levelTag}>MISTURAR ATÉ</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.levelSelector}>
          {quizLevels.map((level) => (
            <Pressable
              key={level.id}
              style={[styles.levelChip, freeLevelSelection === level.id && styles.levelChipActive]}
              onPress={() => setFreeLevelSelection(level.id)}
            >
              <Text style={[styles.levelChipText, freeLevelSelection === level.id && styles.levelChipTextActive]}>{level.id}</Text>
            </Pressable>
          ))}
          <Pressable
            style={[styles.allLevelsChip, freeLevelSelection === 'all' && styles.levelChipActive]}
            onPress={() => setFreeLevelSelection('all')}
          >
            <Text style={[styles.levelChipText, freeLevelSelection === 'all' && styles.levelChipTextActive]}>Todos</Text>
          </Pressable>
        </ScrollView>
        <Text style={styles.cardSub}>
          Cada nível até {freeMaxLevel} aparece ao menos uma vez; questões extras são sorteadas quando houver espaço.
        </Text>
        <Pressable style={styles.primaryButton} onPress={startFreeRound}>
          <Text style={styles.primaryButtonText}>Começar modo livre</Text>
          <Ionicons name="play" size={18} color={colors.text} />
        </Pressable>
      </Card>

      {legacyProgress.some((item) => item.attempts > 0) && (
        <Card>
          <Text style={styles.cardTitle}>Histórico da trilha anterior</Text>
          <Text style={styles.cardSub}>Seus resultados antigos foram preservados; a nova trilha começa com desbloqueios próprios.</Text>
          {legacyProgress.filter((item) => item.attempts > 0).map((item) => (
            <Text key={item.level} style={styles.levelRecord}>
              {['Notas naturais', 'Sustenidos e bemóis', 'Escalas e acordes maiores', 'Escalas e acordes menores'][item.level - 1]}:
              {' '}{item.best_score} pontos em {item.attempts} tentativa(s){item.passed ? ' • concluído' : ''}
            </Text>
          ))}
        </Card>
      )}
      <Text style={styles.sectionTitle}>Trilha em 4 módulos</Text>
      <Text style={styles.cardSub}>São 12 níveis curtos. Complete cada treinamento e acerte 80% para avançar.</Text>
      {quizModules.map((module, moduleIndex) => {
        const moduleLevels = quizLevels.filter((level) => module.levelIds.includes(level.id));
        const completedLevels = moduleLevels.filter((level) =>
          progress.some((item) => item.level === level.id && item.passed === 1)
        ).length;
        const expanded = expandedQuizModule === module.id;
        return (
          <View key={module.id} style={styles.quizModuleSection}>
            <Pressable
              style={styles.quizModuleCard}
              onPress={() => setExpandedQuizModule(expanded ? 0 : module.id)}
            >
              <View style={styles.quizModuleTopline}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.levelTag}>MÓDULO {moduleIndex + 1}</Text>
                  <Text style={styles.cardTitle}>{module.title}</Text>
                  <Text style={styles.moduleProgress}>{completedLevels}/{moduleLevels.length} níveis concluídos</Text>
                </View>
                <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={20} color={colors.purple} />
              </View>
            </Pressable>
            {expanded && moduleLevels.map((level) => {
              const levelProgress = progress.find((item) => item.level === level.id);
              const unlocked = isLevelUnlocked(level.id);
              return (
                <Pressable
                  key={level.id}
                  disabled={!unlocked}
                  onPress={() => startLevelTraining(level.id)}
                  style={[styles.levelCard, !unlocked && styles.lockedCard]}
                >
                  <View style={styles.levelNumber}>
                    <Text style={styles.levelNumberText}>{level.id}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{level.title}</Text>
                    <Text style={styles.cardSub}>{level.subtitle}</Text>
                    <Text style={styles.levelRecord}>
                      {levelProgress?.attempts
                        ? `Melhor: ${levelProgress.best_score}/${level.questionCount} • ${levelProgress.attempts} tentativa(s)`
                        : unlocked ? 'Treinamento disponível' : 'Conclua o nível anterior para desbloquear'}
                    </Text>
                  </View>
                  <Ionicons
                    name={levelProgress?.passed ? 'checkmark-circle' : unlocked ? 'chevron-forward' : 'lock-closed'}
                    size={22}
                    color={levelProgress?.passed ? colors.green : unlocked ? colors.purple : colors.muted}
                  />
                </Pressable>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 18, paddingBottom: 38 },
  title: { color: colors.text, fontSize: 29, lineHeight: 35, fontWeight: '900', marginBottom: 8 },
  lead: { color: colors.muted, fontSize: 15, lineHeight: 23, marginBottom: 12 },
  eyebrow: { color: colors.purple, fontSize: 11, fontWeight: '900', letterSpacing: 1.2, marginBottom: 6 },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: '900', marginTop: 9, marginBottom: 9 },
  card: { backgroundColor: colors.surface, borderRadius: 17, padding: 15, marginTop: 12, borderWidth: 1, borderColor: '#292D38' },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '800', marginBottom: 4 },
  cardSub: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  lessonText: { color: colors.text, fontSize: 14, lineHeight: 22 },
  backButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', marginBottom: 12, paddingVertical: 4 },
  backText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  trainingHeading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  numberBadge: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
  numberText: { color: colors.text, fontWeight: '900' },
  primaryButton: { minHeight: 50, borderRadius: 13, backgroundColor: colors.purple, marginTop: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  primaryButtonText: { color: colors.text, fontSize: 14, fontWeight: '900', textAlign: 'center', flexShrink: 1 },
  secondaryButton: { height: 46, borderRadius: 13, backgroundColor: colors.surface2, marginTop: 10, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: colors.text, fontSize: 13, fontWeight: '800' },
  levelCard: { backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: '#292D38', padding: 14, marginTop: 9, flexDirection: 'row', alignItems: 'center', gap: 11 },
  quizModuleSection: { marginTop: 12 },
  quizModuleCard: { backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: '#292D38', padding: 14 },
  quizModuleTopline: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  moduleProgress: { color: colors.blue, fontSize: 11, fontWeight: '700', marginTop: 6 },
  lockedCard: { opacity: 0.5 },
  levelNumber: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#302D50', alignItems: 'center', justifyContent: 'center' },
  levelNumberText: { color: colors.purple, fontSize: 17, fontWeight: '900' },
  levelRecord: { color: colors.blue, fontSize: 11, fontWeight: '700', marginTop: 6 },
  levelTag: { color: colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 0.8, marginBottom: 7 },
  levelSelector: { flexDirection: 'row', gap: 8, marginBottom: 10, marginTop: 3 },
  levelChip: { width: 42, height: 38, borderRadius: 10, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center' },
  allLevelsChip: { height: 38, borderRadius: 10, paddingHorizontal: 12, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center' },
  levelChipActive: { backgroundColor: colors.purple },
  levelChipText: { color: colors.muted, fontSize: 12, fontWeight: '800' },
  levelChipTextActive: { color: colors.text },
  quizTopline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  scorePill: { backgroundColor: colors.surface2, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 6 },
  scoreText: { color: colors.text, fontWeight: '900' },
  questionTitle: { color: colors.text, fontSize: 19, fontWeight: '900', lineHeight: 25, marginBottom: 5 },
  contextLabel: { color: colors.gold, fontSize: 12, fontWeight: '800', marginTop: 8 },
  feedbackBox: { borderRadius: 13, padding: 12, marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1 },
  feedbackCorrect: { backgroundColor: '#162D28', borderColor: '#2D6855' },
  feedbackWrong: { backgroundColor: '#321D26', borderColor: '#783A4A' },
  feedbackText: { color: colors.text, flex: 1, fontSize: 13, lineHeight: 19, fontWeight: '700' },
  keyboardHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  miniLabel: { color: colors.blue, fontSize: 11, fontWeight: '800' },
  scaleTask: { alignItems: 'center', paddingVertical: 10 },
  scaleCounter: { color: colors.gold, fontSize: 28, fontWeight: '900', marginBottom: 5 },
  chordNotes: { color: colors.green, fontSize: 13, fontWeight: '800', marginTop: 10 },
  mysteryWrap: { alignItems: 'center', paddingTop: 12, paddingBottom: 4 },
  mysteryKey: { width: 96, height: 120, backgroundColor: colors.text, borderRadius: 10, borderColor: '#AAAEB8', borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  mysteryBlack: { backgroundColor: '#242632', borderColor: colors.purple },
  mysteryLabel: { color: colors.purple, fontSize: 25, fontWeight: '900' },
  listenButton: { height: 42, borderRadius: 11, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 7, marginTop: 8 },
  choiceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  choiceButton: { minWidth: '47%', flexGrow: 1, minHeight: 46, borderRadius: 11, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center', padding: 8 },
  choiceText: { color: colors.text, fontSize: 14, fontWeight: '800' },
  correctChoice: { backgroundColor: '#215442' },
  wrongChoice: { backgroundColor: '#612D3B' },
  resultIcon: { alignSelf: 'center', width: 90, height: 90, borderRadius: 45, backgroundColor: '#302D50', alignItems: 'center', justifyContent: 'center', marginVertical: 18 },
  resultScore: { color: colors.text, fontSize: 40, fontWeight: '900', textAlign: 'center' },
});
