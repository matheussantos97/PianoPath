import type { SQLiteDatabase } from 'expo-sqlite';
import { curriculum, LearningStatus } from '../data/curriculum';
import { quizLevels } from '../data/noteQuiz';

export interface TopicProgress {
  topic_id: string;
  status: LearningStatus;
  actual_minutes: number;
  confidence: number;
  notes: string;
  estimated_minutes: number;
  updated_at: string;
}

export interface StudySession {
  id: number;
  topic_id: string;
  minutes: number;
  studied_at: string;
  notes: string;
}

export interface QuizLevelProgress {
  level: number;
  best_score: number;
  attempts: number;
  passed: number;
  updated_at: string;
}

export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS topic_progress (
      topic_id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'nao_iniciado',
      actual_minutes INTEGER NOT NULL DEFAULT 0,
      confidence INTEGER NOT NULL DEFAULT 0,
      notes TEXT NOT NULL DEFAULT '',
      estimated_minutes INTEGER NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS study_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      topic_id TEXT NOT NULL,
      minutes INTEGER NOT NULL,
      studied_at TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS repertoire_progress (
      song_id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'nao_iniciado',
      section_progress TEXT NOT NULL DEFAULT '{}',
      notes TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS quiz_level_progress (
      level INTEGER PRIMARY KEY,
      best_score INTEGER NOT NULL DEFAULT 0,
      attempts INTEGER NOT NULL DEFAULT 0,
      passed INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS note_quiz_level_progress (
      level INTEGER PRIMARY KEY,
      best_score INTEGER NOT NULL DEFAULT 0,
      attempts INTEGER NOT NULL DEFAULT 0,
      passed INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
  `);

  for (const topic of curriculum) {
    await db.runAsync(
      `INSERT OR IGNORE INTO topic_progress
       (topic_id, status, actual_minutes, confidence, notes, estimated_minutes, updated_at)
       VALUES (?, 'nao_iniciado', 0, 0, '', ?, ?)`,
      [topic.id, topic.estimatedMinutes, new Date().toISOString()]
    );
  }

  for (const level of quizLevels) {
    await db.runAsync(
      `INSERT OR IGNORE INTO note_quiz_level_progress (level, updated_at) VALUES (?, ?)`,
      [level.id, new Date().toISOString()]
    );
  }
}

export function getTopicProgress(db: SQLiteDatabase, topicId: string): TopicProgress {
  return db.getFirstSync<TopicProgress>(
    'SELECT * FROM topic_progress WHERE topic_id = ?',
    [topicId]
  )!;
}

export function getAllProgress(db: SQLiteDatabase): TopicProgress[] {
  return db.getAllSync<TopicProgress>('SELECT * FROM topic_progress');
}

export function updateTopicStatus(db: SQLiteDatabase, topicId: string, status: LearningStatus) {
  db.runSync(
    'UPDATE topic_progress SET status = ?, updated_at = ? WHERE topic_id = ?',
    [status, new Date().toISOString(), topicId]
  );
}

export function updateTopicEstimate(db: SQLiteDatabase, topicId: string, minutes: number) {
  db.runSync(
    'UPDATE topic_progress SET estimated_minutes = ?, updated_at = ? WHERE topic_id = ?',
    [minutes, new Date().toISOString(), topicId]
  );
}

export function updateTopicNotes(db: SQLiteDatabase, topicId: string, notes: string) {
  db.runSync(
    'UPDATE topic_progress SET notes = ?, updated_at = ? WHERE topic_id = ?',
    [notes, new Date().toISOString(), topicId]
  );
}

export function updateTopicConfidence(db: SQLiteDatabase, topicId: string, confidence: number) {
  db.runSync(
    'UPDATE topic_progress SET confidence = ?, updated_at = ? WHERE topic_id = ?',
    [confidence, new Date().toISOString(), topicId]
  );
}

export function addStudySession(db: SQLiteDatabase, topicId: string, minutes: number, notes = '') {
  db.runSync(
    'INSERT INTO study_sessions (topic_id, minutes, studied_at, notes) VALUES (?, ?, ?, ?)',
    [topicId, minutes, new Date().toISOString(), notes]
  );
  db.runSync(
    'UPDATE topic_progress SET actual_minutes = actual_minutes + ?, updated_at = ? WHERE topic_id = ?',
    [minutes, new Date().toISOString(), topicId]
  );
}

export function getQuizProgress(db: SQLiteDatabase): QuizLevelProgress[] {
  return db.getAllSync<QuizLevelProgress>(
    'SELECT * FROM note_quiz_level_progress ORDER BY level'
  );
}

export function getLegacyQuizProgress(db: SQLiteDatabase): QuizLevelProgress[] {
  return db.getAllSync<QuizLevelProgress>(
    'SELECT * FROM quiz_level_progress ORDER BY level'
  );
}

export function recordQuizAttempt(db: SQLiteDatabase, level: number, score: number, passed: boolean) {
  db.runSync(
    `UPDATE note_quiz_level_progress
     SET best_score = MAX(best_score, ?),
         attempts = attempts + 1,
         passed = MAX(passed, ?),
         updated_at = ?
     WHERE level = ?`,
    [score, passed ? 1 : 0, new Date().toISOString(), level]
  );
}
