import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NoteQuestion, formatNoteName } from '../data/noteQuiz';

const colors = {
  bg: '#0E1016',
  purple: '#8B7CF6',
  green: '#62CFA8',
  red: '#F48A98',
  ink: '#181A22',
  muted: '#A9AFC0',
  white: '#FFFFFF',
};

const whitePitchClasses = [0, 2, 4, 5, 7, 9, 11];
const noteNames = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];

function midiName(midi: number) {
  return noteNames[((midi % 12) + 12) % 12];
}

function keyColor(
  midi: number,
  isBlack: boolean,
  correctMidi?: number,
  selectedMidi?: number,
  correctMidis: number[] = []
) {
  if (correctMidi === midi || correctMidis.includes(midi)) return colors.green;
  if (selectedMidi === midi && selectedMidi !== correctMidi && !correctMidis.includes(midi)) return colors.red;
  return isBlack ? colors.ink : colors.white;
}

export default function PianoKeyboard({
  onKeyPress,
  correctMidi,
  selectedMidi,
  correctMidis,
}: {
  onKeyPress: (midi: number) => void;
  correctMidi?: number;
  selectedMidi?: number;
  correctMidis?: number[];
}) {
  const whiteKeys = Array.from({ length: 25 }, (_, index) => index + 60)
    .filter((midi) => whitePitchClasses.includes(midi % 12));
  const blackKeys = Array.from({ length: 25 }, (_, index) => index + 60)
    .filter((midi) => !whitePitchClasses.includes(midi % 12));
  const whiteWidth = 39;
  const blackWidth = 25;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.scrollContent}>
      <View style={[styles.keyboard, { width: whiteKeys.length * whiteWidth }]}>
        <View style={styles.whiteRow}>
          {whiteKeys.map((midi) => {
            const isCorrect = correctMidi === midi || Boolean(correctMidis?.includes(midi));
            const isSelected = selectedMidi === midi;
            return (
              <Pressable
                key={midi}
                accessibilityRole="button"
                accessibilityLabel={`Tecla ${midiName(midi)} oitava ${Math.floor(midi / 12) - 1}`}
                onPress={() => onKeyPress(midi)}
                style={[
                  styles.whiteKey,
                  { width: whiteWidth },
                  isCorrect && styles.correctKey,
                  isSelected && !isCorrect && styles.wrongKey,
                ]}
              >
                {midi % 12 === 0 && (
                  <Text style={styles.octaveLabel}>{Math.floor(midi / 12) - 1}</Text>
                )}
                <Text style={styles.whiteLabel}>{midiName(midi)}</Text>
              </Pressable>
            );
          })}
        </View>
        {blackKeys.map((midi) => {
          const previousWhiteIndex = whiteKeys.indexOf(midi - 1);
          const isCorrect = correctMidi === midi;
          const isSelected = selectedMidi === midi;
          return (
            <Pressable
              key={midi}
              accessibilityRole="button"
              accessibilityLabel={`Tecla ${formatNoteName({
                midi,
                letter: (['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B'] as NoteQuestion['letter'][])[midi % 12],
                octave: Math.floor(midi / 12) - 1,
                accidental: 'sharp',
              })}, também conhecida por ${formatNoteName({
                midi,
                letter: (['C', 'D', 'D', 'E', 'E', 'F', 'G', 'G', 'A', 'A', 'B', 'B'] as NoteQuestion['letter'][])[midi % 12],
                octave: Math.floor(midi / 12) - 1,
                accidental: 'flat',
              })}`}
              onPress={() => onKeyPress(midi)}
              style={[
                styles.blackKey,
                {
                  left: (previousWhiteIndex + 1) * whiteWidth - blackWidth / 2,
                  width: blackWidth,
                  backgroundColor: keyColor(midi, true, correctMidi, selectedMidi, correctMidis),
                },
              ]}
            >
              <Text style={styles.blackLabel}>{midiName(midi)}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 4 },
  keyboard: { height: 160, position: 'relative', paddingTop: 0 },
  whiteRow: { flexDirection: 'row', height: 160 },
  whiteKey: {
    height: 158,
    backgroundColor: colors.white,
    borderColor: '#9296A3',
    borderWidth: 1,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  blackKey: {
    position: 'absolute',
    top: 0,
    height: 94,
    backgroundColor: colors.ink,
    borderColor: '#05060A',
    borderWidth: 1,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 6,
    zIndex: 2,
  },
  whiteLabel: { color: '#353846', fontSize: 9, fontWeight: '700' },
  blackLabel: { color: colors.white, fontSize: 7, fontWeight: '700' },
  octaveLabel: { position: 'absolute', top: 5, color: colors.purple, fontSize: 9, fontWeight: '900' },
  correctKey: { backgroundColor: colors.green },
  wrongKey: { backgroundColor: colors.red },
});
