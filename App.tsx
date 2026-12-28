import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import {
  addStudySession,
  getAllProgress,
  getTopicProgress,
  initializeDatabase,
  updateTopicConfidence,
  updateTopicEstimate,
  updateTopicNotes,
  updateTopicStatus,
  TopicProgress,
} from './src/lib/database';
import { curriculum, curriculumModules, LearningStatus, LearningTopic } from './src/data/curriculum';
import { repertoire } from './src/data/repertoire';
import { lessonContent } from './src/data/lessonContent';
import LessonIllustration from './src/components/LessonIllustration';
import NoteQuizScreen from './src/screens/NoteQuizScreen';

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

const Tab = createBottomTabNavigator();
const LearnStack = createNativeStackNavigator();

const statusLabels: Record<LearningStatus, string> = {
  nao_iniciado: 'Não iniciado',
  em_andamento: 'Em andamento',
  estudado: 'Estudado',
  em_pratica: 'Em prática',
  dominado: 'Dominado',
  precisa_revisar: 'Precisa revisar',
};

function isTopicAvailable(topic: LearningTopic, progress: TopicProgress[]) {
  return topic.prerequisites.length === 0 || topic.prerequisites.every((id) =>
    progress.find((item) => item.topic_id === id)?.status === 'dominado'
  );
}

function ProgressRing({ value, size = 92 }: { value: number; size?: number }) {
  return (
    <View style={[styles.ring, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={styles.ringValue}>{value}%</Text>
      <Text style={styles.ringLabel}>geral</Text>
    </View>
  );
}

function Card({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, onPress && pressed && { opacity: 0.75 }]}
    >
      {children}
    </Pressable>
  );
}

function HomeScreen({ navigation }: any) {
  const db = useSQLiteContext();
  const progress = getAllProgress(db);
  const mastered = progress.filter((item) => item.status === 'dominado').length;
  const inProgress = progress.filter((item) => item.status === 'em_andamento' || item.status === 'em_pratica').length;
  const totalMinutes = progress.reduce((sum, item) => sum + item.actual_minutes, 0);
  const percent = progress.length ? Math.round((mastered / progress.length) * 100) : 0;
  const available = curriculum.find((topic) => isTopicAvailable(topic, progress) && getTopicProgress(db, topic.id).status !== 'dominado');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>HOJE</Text>
      <Text style={styles.title}>Boa prática!</Text>

      <Card>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.cardTitle}>Evolução geral</Text>
            <Text style={styles.cardSub}>{mastered} de {curriculum.length} habilidades dominadas</Text>
          </View>
          <ProgressRing value={percent} />
        </View>
        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.statValue}>{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</Text><Text style={styles.statLabel}>Estudadas</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>{inProgress}</Text><Text style={styles.statLabel}>Em prática</Text></View>
        </View>
      </Card>

      {available && (
        <Card onPress={() => navigation.navigate('Aprender', { screen: 'Topic', params: { topicId: available.id } })}>
          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>PRÓXIMO PASSO</Text>
              <Text style={styles.cardTitle}>{available.title}</Text>
              <Text style={styles.cardSub}>{available.description}</Text>
            </View>
            <Ionicons name="arrow-forward-circle" size={38} color={colors.purple} />
          </View>
        </Card>
      )}

      <Card onPress={() => navigation.navigate('Aprender', { screen: 'Quiz' })}>
        <View style={styles.taskRow}>
          <View style={[styles.taskIcon, { backgroundColor: colors.purple }]}>
            <Ionicons name="game-controller" size={19} color="#10131A" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Desafio musical</Text>
            <Text style={styles.cardSub}>Leia notas, toque escalas e monte acordes.</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Treino recomendado</Text>
      {['Aquecimento e técnica', 'Teoria aplicada', 'Repertório'].map((item, index) => (
        <Card key={item}>
          <View style={styles.taskRow}>
            <View style={[styles.taskIcon, { backgroundColor: [colors.purple, colors.blue, colors.gold][index] }]}>
              <Ionicons name={['fitness', 'musical-notes', 'library'][index] as any} size={18} color="#10131A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item}</Text>
              <Text style={styles.cardSub}>{[10, 15, 20][index]} minutos</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

function LearnListScreen({ navigation }: any) {
  const db = useSQLiteContext();
  const [query, setQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<string[]>(['instrumento-teclado']);
  const progress = getAllProgress(db);
  const normalizedQuery = query.trim().toLowerCase();
  const toggleModule = (moduleId: string) => {
    setExpandedModules((current) => current.includes(moduleId)
      ? current.filter((id) => id !== moduleId)
      : [...current, moduleId]
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={20} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar conteúdo"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Card onPress={() => navigation.navigate('Quiz')}>
          <View style={styles.taskRow}>
            <View style={[styles.taskIcon, { backgroundColor: colors.purple }]}>
              <Ionicons name="game-controller" size={19} color="#10131A" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Desafio musical</Text>
              <Text style={styles.cardSub}>Treinamento, níveis e modo livre</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </View>
        </Card>
        {curriculumModules.map((module, moduleIndex) => {
          const allModuleTopics = module.topicIds
            .map((topicId) => curriculum.find((topic) => topic.id === topicId))
            .filter((topic): topic is LearningTopic => Boolean(topic));
          const moduleMatches = module.title.toLowerCase().includes(normalizedQuery);
          const moduleTopics = allModuleTopics.filter((topic) =>
            !normalizedQuery || moduleMatches ||
            topic.title.toLowerCase().includes(normalizedQuery) ||
            topic.category.toLowerCase().includes(normalizedQuery)
          );
          if (moduleTopics.length === 0) return null;

          const mastered = moduleTopics.filter((topic) => getTopicProgress(db, topic.id).status === 'dominado').length;
          const expanded = normalizedQuery.length > 0 || expandedModules.includes(module.id);
          return (
            <View key={module.id} style={styles.moduleSection}>
              <Pressable style={styles.moduleCard} onPress={() => toggleModule(module.id)}>
                <View style={styles.moduleTopline}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eyebrow}>MÓDULO {moduleIndex + 1}</Text>
                    <Text style={styles.cardTitle}>{module.title}</Text>
                  </View>
                  <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={20} color={colors.purple} />
                </View>
                <Text style={styles.cardSub}>{module.description}</Text>
                <Text style={styles.moduleProgress}>{mastered}/{moduleTopics.length} tópicos dominados</Text>
              </Pressable>
              {expanded && moduleTopics.map((topic) => {
                const item = getTopicProgress(db, topic.id);
                const available = isTopicAvailable(topic, progress);
                return (
                  <Card key={topic.id} onPress={() => navigation.navigate('Topic', { topicId: topic.id })}>
                    <View style={styles.topicHeader}>
                      <View>
                        <Text style={styles.category}>{topic.category}</Text>
                        <Text style={styles.cardTitle}>{topic.title}</Text>
                      </View>
                      <View style={[styles.statusDot, { backgroundColor: available ? colors.green : colors.muted }]} />
                    </View>
                    <Text style={styles.cardSub}>{topic.description}</Text>
                    <View style={styles.topicFooter}>
                      <Text style={styles.miniLabel}>{Math.floor(topic.estimatedMinutes / 60)}h {topic.estimatedMinutes % 60}m</Text>
                      <Text style={[styles.statusText, item.status === 'dominado' && { color: colors.green }]}>
                        {available ? statusLabels[item.status] : 'Bloqueado'}
                      </Text>
                    </View>
                  </Card>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

function TopicScreen({ route, navigation }: any) {
  const db = useSQLiteContext();
  const topic = curriculum.find((item) => item.id === route.params.topicId)!;
  const lesson = lessonContent[topic.id];
  const [progress, setProgress] = useState(getTopicProgress(db, topic.id));
  const [timerRunning, setTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [notes, setNotes] = useState(progress.notes);
  const allProgress = getAllProgress(db);
  const available = isTopicAvailable(topic, allProgress);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const refresh = () => setProgress(getTopicProgress(db, topic.id));
  const finishSession = () => {
    const minutes = Math.max(1, Math.round(seconds / 60));
    addStudySession(db, topic.id, minutes);
    setSeconds(0);
    setTimerRunning(false);
    refresh();
  };
  const saveNotes = () => {
    updateTopicNotes(db, topic.id, notes);
    refresh();
  };
  const openVideoSearch = async (search: string) => {
    const query = encodeURIComponent(search);
    try {
      await Linking.openURL(`https://www.youtube.com/results?search_query=${query}`);
    } catch {
      Alert.alert('Não foi possível abrir o YouTube', 'Verifique sua conexão ou tente novamente mais tarde.');
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>
      <Text style={styles.category}>{topic.category}</Text>
      <Text style={styles.topicTitle}>{topic.title}</Text>
      <Text style={styles.lead}>{topic.description}</Text>

      <Card>
        <Text style={styles.sectionTitle}>Entenda o assunto</Text>
        <Text style={styles.lessonText}>{lesson.introduction}</Text>
        {lesson.visual && <LessonIllustration visual={lesson.visual} />}
      </Card>

      {lesson.sections.map((section, index) => (
        <Card key={section.heading}>
          <Text style={styles.cardTitle}>{section.heading}</Text>
          <Text style={styles.lessonText}>{section.explanation}</Text>
          <View style={styles.exampleBox}>
            <Text style={styles.exampleLabel}>EXEMPLO NO TECLADO</Text>
            <Text style={styles.exampleText}>{section.example}</Text>
          </View>
          {index === 0 && !lesson.visual && <LessonIllustration visual="hands-together" />}
        </Card>
      ))}

      <Card>
        <Text style={styles.cardTitle}>Ideia principal</Text>
        <Text style={styles.lessonText}>{lesson.takeaway}</Text>
      </Card>

      <Card>
        <View style={styles.videoHeader}>
          <Ionicons name="logo-youtube" size={24} color="#FF5A65" />
          <Text style={styles.cardTitle}>Sugestões de videoaulas</Text>
        </View>
        <Text style={styles.cardSub}>
          Estas buscas mostram vídeos atuais do YouTube relacionados ao conteúdo. Confira o professor e se a aula realmente ensina este tema.
        </Text>
        {[
          { label: 'Aula explicada em português', query: `aula de piano ${topic.title} explicação português brasileiro` },
          { label: 'Exercícios para praticar', query: `exercícios de piano ${topic.title} aula iniciante` },
          { label: 'Demonstração no teclado', query: `${topic.title} piano demonstração teclado` },
        ].map((suggestion) => (
          <Pressable
            key={suggestion.label}
            style={styles.youtubeButton}
            onPress={() => openVideoSearch(suggestion.query)}
          >
            <Ionicons name="logo-youtube" size={18} color={colors.text} />
            <Text style={styles.buttonText}>{suggestion.label}</Text>
            <Ionicons name="open-outline" size={16} color={colors.text} />
          </Pressable>
        ))}
      </Card>

      {!available && (
        <Card>
          <Text style={styles.warningText}>Pré-requisitos</Text>
          {topic.prerequisites.map((id) => {
            const requirement = curriculum.find((item) => item.id === id);
            const state = getTopicProgress(db, id).status;
            return <Text key={id} style={styles.cardSub}>• {requirement?.title}: {statusLabels[state]}</Text>;
          })}
        </Card>
      )}

      <Card>
        <Text style={styles.cardTitle}>Cronômetro de estudo</Text>
        <Text style={styles.timer}>
          {String(Math.floor(seconds / 3600)).padStart(2, '0')}:
          {String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:
          {String(seconds % 60).padStart(2, '0')}
        </Text>
        <View style={styles.actionRow}>
          <Pressable style={[styles.button, timerRunning && styles.buttonSecondary]} onPress={() => setTimerRunning((value) => !value)}>
            <Ionicons name={timerRunning ? 'pause' : 'play'} size={18} color={colors.text} />
            <Text style={styles.buttonText}>{timerRunning ? 'Pausar' : 'Iniciar'}</Text>
          </Pressable>
          <Pressable style={styles.buttonSecondary} onPress={finishSession} disabled={seconds === 0}>
            <Ionicons name="checkmark" size={18} color={colors.text} />
            <Text style={styles.buttonText}>Registrar</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Objetivos</Text>
        {topic.objectives.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
        <Text style={[styles.cardTitle, { marginTop: 16 }]}>Exercícios</Text>
        {topic.exercises.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
        <Text style={[styles.cardTitle, { marginTop: 16 }]}>Critério de domínio</Text>
        {topic.masteryCriteria.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Status de aprendizagem</Text>
        <View style={styles.statusGrid}>
          {(['em_andamento', 'estudado', 'em_pratica', 'dominado', 'precisa_revisar'] as LearningStatus[]).map((status) => (
            <Pressable
              key={status}
              style={[styles.statusChip, progress.status === status && styles.statusChipActive]}
              onPress={() => { updateTopicStatus(db, topic.id, status); refresh(); }}
            >
              <Text style={styles.statusChipText}>{statusLabels[status]}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Tempo planejado</Text>
        <TextInput
          keyboardType="numeric"
          value={String(progress.estimated_minutes)}
          onChangeText={(value) => {
            const minutes = Number(value);
            if (Number.isFinite(minutes) && minutes >= 0) updateTopicEstimate(db, topic.id, minutes);
          }}
          style={styles.input}
        />
        <Text style={styles.cardSub}>{progress.actual_minutes} minutos registrados</Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Confiança</Text>
        <View style={styles.confidenceRow}>
          {[1, 2, 3, 4, 5].map((value) => (
            <Pressable
              key={value}
              onPress={() => { updateTopicConfidence(db, topic.id, value); refresh(); }}
              style={[styles.confidenceDot, progress.confidence >= value && { backgroundColor: colors.gold }]}
            />
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Minhas observações</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="Registre dificuldades, ideias e próximos passos"
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.textArea]}
        />
        <Pressable style={styles.saveButton} onPress={saveNotes}>
          <Text style={styles.buttonText}>Salvar observações</Text>
        </Pressable>
      </Card>
    </ScrollView>
  );
}

function LearnStackScreen() {
  return (
    <LearnStack.Navigator screenOptions={{ headerShown: false }}>
      <LearnStack.Screen name="LearnList" component={LearnListScreen} />
      <LearnStack.Screen name="Topic" component={TopicScreen} />
      <LearnStack.Screen name="Quiz" component={NoteQuizScreen} />
    </LearnStack.Navigator>
  );
}

function TreeScreen() {
  const db = useSQLiteContext();
  const progress = getAllProgress(db);
  const categories = Array.from(new Set(curriculum.map((topic) => topic.category)));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Árvore de habilidades</Text>
      {categories.map((category) => (
        <View key={category} style={styles.treeCategory}>
          <Text style={styles.sectionTitle}>{category}</Text>
          {curriculum.filter((topic) => topic.category === category).map((topic) => {
            const item = getTopicProgress(db, topic.id);
            const available = isTopicAvailable(topic, progress);
            return (
              <View key={topic.id} style={[
                styles.treeNode,
                item.status === 'dominado' && styles.treeNodeMastered,
                !available && styles.treeNodeBlocked,
              ]}>
                <Ionicons
                  name={item.status === 'dominado' ? 'checkmark-circle' : available ? 'radio-button-on' : 'lock-closed'}
                  size={20}
                  color={item.status === 'dominado' ? colors.green : available ? colors.purple : colors.muted}
                />
                <Text style={styles.treeNodeText}>{topic.title}</Text>
              </View>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

function RepertoireScreen() {
  const db = useSQLiteContext();
  const progress = getAllProgress(db);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Repertório</Text>
      {repertoire.map((song) => {
        const missing = song.prerequisites.filter((id) => getTopicProgress(db, id)?.status !== 'dominado');
        return (
          <Card key={song.id}>
            <View style={styles.topicHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.category}>{song.style} • {song.difficulty}</Text>
                <Text style={styles.cardTitle}>{song.title}</Text>
                <Text style={styles.cardSub}>{song.composer}</Text>
              </View>
              <Text style={styles.hourBadge}>{song.estimatedHours}h</Text>
            </View>
            <Text style={styles.cardSub}>{song.sourceNote}</Text>
            <Text style={[styles.cardTitle, { marginTop: 12 }]}>Partes</Text>
            {song.sections.map((section) => <Text key={section} style={styles.bullet}>• {section}</Text>)}
            {missing.length > 0 && (
              <View style={styles.warningBox}>
                <Text style={styles.warningText}>Preparação recomendada</Text>
                {missing.map((id) => (
                  <Text key={id} style={styles.cardSub}>
                    • {curriculum.find((topic) => topic.id === id)?.title ?? id}
                  </Text>
                ))}
              </View>
            )}
          </Card>
        );
      })}
    </ScrollView>
  );
}

function ProgressScreen() {
  const db = useSQLiteContext();
  const progress = getAllProgress(db);
  const mastered = progress.filter((item) => item.status === 'dominado').length;
  const studied = progress.filter((item) => item.status !== 'nao_iniciado').length;
  const minutes = progress.reduce((sum, item) => sum + item.actual_minutes, 0);
  const categories = ['Fundamentos', 'Teoria', 'Tecnica', 'Leitura', 'Musicalidade', 'Harmonia', 'Repertorio'];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Meu progresso</Text>
      <Card>
        <View style={styles.progressSummary}>
          <ProgressRing value={progress.length ? Math.round((mastered / progress.length) * 100) : 0} size={108} />
          <View>
            <Text style={styles.bigStat}>{minutes} min</Text>
            <Text style={styles.cardSub}>tempo registrado</Text>
          </View>
        </View>
      </Card>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { flex: 1 }]}><Text style={styles.statValue}>{studied}</Text><Text style={styles.statLabel}>Estudados</Text></View>
        <View style={[styles.statCard, { flex: 1 }]}><Text style={styles.statValue}>{mastered}</Text><Text style={styles.statLabel}>Dominados</Text></View>
      </View>

      <Text style={styles.sectionTitle}>Por categoria</Text>
      {categories.map((category) => {
        const topics = curriculum.filter((topic) => topic.category === category);
        const complete = topics.filter((topic) => getTopicProgress(db, topic.id).status === 'dominado').length;
        const width = topics.length ? (complete / topics.length) * 100 : 0;
        return (
          <View key={category} style={styles.barRow}>
            <View style={styles.rowBetween}>
              <Text style={styles.cardSub}>{category}</Text>
              <Text style={styles.cardSub}>{complete}/{topics.length}</Text>
            </View>
            <View style={styles.barTrack}><View style={[styles.barFill, { width: `${width}%` }]} /></View>
          </View>
        );
      })}

      <Text style={styles.sectionTitle}>Último status</Text>
      {progress.filter((item) => item.status !== 'nao_iniciado').slice(-8).reverse().map((item) => (
        <Card key={item.topic_id}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>{curriculum.find((topic) => topic.id === item.topic_id)?.title}</Text>
            <Text style={styles.statusText}>{statusLabels[item.status]}</Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: '#292D38', height: Platform.OS === 'ios' ? 88 : 68, paddingBottom: Platform.OS === 'ios' ? 24 : 8, paddingTop: 8 },
        tabBarActiveTintColor: colors.purple,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, any> = { Início: 'home', Aprender: 'book', Árvore: 'git-network', Repertório: 'musical-notes', Progresso: 'stats-chart' };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Aprender" component={LearnStackScreen} />
      <Tab.Screen name="Árvore" component={TreeScreen} />
      <Tab.Screen name="Repertório" component={RepertoireScreen} />
      <Tab.Screen name="Progresso" component={ProgressScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SQLiteProvider databaseName="pianopath.db" onInit={initializeDatabase}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tabs />
      </NavigationContainer>
    </SQLiteProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 36 },
  title: { color: colors.text, fontSize: 30, fontWeight: '800', marginBottom: 18 },
  topicTitle: { color: colors.text, fontSize: 28, fontWeight: '800', marginBottom: 8 },
  lead: { color: colors.muted, fontSize: 16, lineHeight: 24, marginBottom: 14 },
  lessonText: { color: colors.text, fontSize: 14, lineHeight: 23, marginTop: 4 },
  exampleBox: { backgroundColor: '#211F39', borderLeftWidth: 3, borderLeftColor: colors.gold, borderRadius: 10, padding: 12, marginTop: 12 },
  exampleLabel: { color: colors.gold, fontSize: 10, fontWeight: '900', letterSpacing: 0.8, marginBottom: 5 },
  exampleText: { color: colors.text, fontSize: 13, lineHeight: 20 },
  videoHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  youtubeButton: { height: 46, borderRadius: 12, backgroundColor: '#B52436', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12 },
  eyebrow: { color: colors.purple, fontSize: 12, fontWeight: '800', letterSpacing: 1.2, marginBottom: 6 },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: '800', marginTop: 8, marginBottom: 10 },
  card: { backgroundColor: colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#242836' },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4 },
  cardSub: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  moduleSection: { marginTop: 8 },
  moduleCard: { backgroundColor: colors.surface, borderRadius: 16, padding: 15, borderWidth: 1, borderColor: '#292D38' },
  moduleTopline: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  moduleProgress: { color: colors.blue, fontSize: 11, fontWeight: '700', marginTop: 8 },
  category: { color: colors.purple, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 4 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ring: { borderWidth: 8, borderColor: colors.purple, alignItems: 'center', justifyContent: 'center', backgroundColor: '#211F39' },
  ringValue: { color: colors.text, fontSize: 20, fontWeight: '900' },
  ringLabel: { color: colors.muted, fontSize: 11 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  stat: { flex: 1, backgroundColor: colors.surface2, borderRadius: 12, padding: 12 },
  statCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, alignItems: 'center', marginRight: 6 },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '900' },
  statLabel: { color: colors.muted, fontSize: 12, marginTop: 3 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  taskIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  searchWrap: { margin: 16, marginBottom: 4, height: 48, borderRadius: 14, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 8 },
  searchInput: { flex: 1, color: colors.text, fontSize: 15 },
  topicHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusDot: { width: 11, height: 11, borderRadius: 6 },
  topicFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  miniLabel: { color: colors.blue, fontSize: 12, fontWeight: '700' },
  statusText: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backText: { color: colors.text, fontSize: 15 },
  warningText: { color: colors.gold, fontSize: 14, fontWeight: '800', marginBottom: 6 },
  bullet: { color: colors.text, fontSize: 14, lineHeight: 22, marginTop: 4 },
  timer: { color: colors.text, fontSize: 42, fontWeight: '900', textAlign: 'center', marginVertical: 12, letterSpacing: 1 },
  actionRow: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, height: 48, borderRadius: 12, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  buttonSecondary: { flex: 1, height: 48, borderRadius: 12, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  buttonText: { color: colors.text, fontSize: 14, fontWeight: '800' },
  statusGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  statusChip: { borderRadius: 10, backgroundColor: colors.surface2, paddingHorizontal: 10, paddingVertical: 9 },
  statusChipActive: { backgroundColor: colors.purple },
  statusChipText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  input: { height: 46, backgroundColor: colors.surface2, color: colors.text, borderRadius: 10, paddingHorizontal: 12, marginVertical: 8 },
  textArea: { height: 100, textAlignVertical: 'top', paddingTop: 12 },
  saveButton: { height: 44, borderRadius: 10, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
  confidenceRow: { flexDirection: 'row', gap: 12, marginTop: 10 },
  confidenceDot: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surface2 },
  treeCategory: { marginBottom: 14 },
  treeNode: { marginLeft: 12, height: 54, borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#292D38', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, marginBottom: 8 },
  treeNodeMastered: { borderColor: colors.green },
  treeNodeBlocked: { opacity: 0.58 },
  treeNodeText: { color: colors.text, fontWeight: '700', flex: 1 },
  hourBadge: { color: colors.gold, fontWeight: '900', backgroundColor: '#332D1D', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6 },
  warningBox: { backgroundColor: '#30291B', borderRadius: 10, padding: 10, marginTop: 12 },
  progressSummary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  bigStat: { color: colors.text, fontSize: 28, fontWeight: '900' },
  barRow: { marginBottom: 12 },
  barTrack: { height: 8, backgroundColor: colors.surface2, borderRadius: 4, marginTop: 6, overflow: 'hidden' },
  barFill: { height: 8, backgroundColor: colors.purple, borderRadius: 4 },
});
