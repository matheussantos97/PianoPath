import React from 'react';
import Svg, { Circle, Ellipse, Line, Text as SvgText } from 'react-native-svg';
import { NoteQuestion, formatNoteName, staffStep } from '../data/noteQuiz';

const colors = {
  purple: '#8B7CF6',
  gold: '#F3C969',
  muted: '#A9AFC0',
  white: '#F6F7FB',
  ink: '#0E1016',
};

export default function StaffNote({ note, showName = false }: { note: NoteQuestion; showName?: boolean }) {
  const y = 114 - staffStep(note) * 7;
  const noteX = 208;
  const stemUp = y >= 72;
  const stemX = noteX + (stemUp ? 7 : -7);
  const stemY = y + (stemUp ? -38 : 38);
  const accidental = note.accidental === 'sharp' ? '♯' : note.accidental === 'flat' ? '♭' : '';
  const ledgerSteps = Array.from({ length: 20 }, (_, index) => index - 4)
    .filter((step) => step % 2 === 0 && (step < 0 || step > 10));

  return (
    <Svg width="100%" height={180} viewBox="0 0 318 180">
      <SvgText x="16" y="20" fill={colors.white} fontSize="12" fontWeight="bold">Clave de Sol</SvgText>
      <SvgText x="86" y="89" fill={colors.purple} fontSize="59">𝄞</SvgText>
      {[44, 58, 72, 86, 100].map((lineY) => (
        <Line key={lineY} x1={145} y1={lineY} x2={290} y2={lineY} stroke={colors.muted} strokeWidth={1} />
      ))}
      {ledgerSteps.map((step) => {
        const ledgerY = 114 - step * 7;
        return (
          <Line key={step} x1={noteX - 15} y1={ledgerY} x2={noteX + 15} y2={ledgerY} stroke={colors.muted} strokeWidth={1} />
        );
      })}
      {accidental !== '' && (
        <SvgText x={noteX - 34} y={y + 6} fill={colors.gold} fontSize="21" fontWeight="bold">
          {accidental}
        </SvgText>
      )}
      <Line
        x1={stemX}
        y1={y}
        x2={stemX}
        y2={stemY}
        stroke={colors.white}
        strokeWidth={2}
      />
      <Ellipse
        cx={noteX}
        cy={y}
        rx={9}
        ry={6}
        fill={colors.gold}
        stroke={colors.gold}
        transform={`rotate(-20 ${noteX} ${y})`}
      />
      <Circle cx={noteX} cy={y} r={2} fill={colors.ink} />
      {showName && (
        <SvgText x={noteX} y={157} fill={colors.gold} fontSize="13" fontWeight="bold" textAnchor="middle">
          {formatNoteName(note)}
        </SvgText>
      )}
    </Svg>
  );
}
