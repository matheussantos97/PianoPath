import React from 'react';
import Svg, { Ellipse, Line, Text as SvgText } from 'react-native-svg';
import { NoteQuestion, formatNoteName, staffStep } from '../data/noteQuiz';

const notesColor = {
  gold: '#F3C969',
  muted: '#A9AFC0',
  purple: '#8B7CF6',
  white: '#F6F7FB',
};

export default function StaffReference({
  notes,
  title = 'Dó central até o próximo Dó',
}: {
  notes: NoteQuestion[];
  title?: string;
}) {
  return (
    <Svg width="100%" height={180} viewBox="0 0 318 180">
      <SvgText x="10" y="18" fill={notesColor.white} fontSize="11" fontWeight="bold">
        {title}
      </SvgText>
      <SvgText x="8" y="92" fill={notesColor.purple} fontSize="49">𝄞</SvgText>
      {[44, 58, 72, 86, 100].map((lineY) => (
        <Line key={lineY} x1={42} y1={lineY} x2={306} y2={lineY} stroke={notesColor.muted} strokeWidth={1} />
      ))}
      {notes.map((note, index) => {
        const x = notes.length === 1 ? 160 : 55 + index * (210 / (notes.length - 1));
        const y = 114 - staffStep(note) * 7;
        const stemY = y >= 72 ? y - 30 : y + 30;
        const stemX = y >= 72 ? x + 6 : x - 6;
        return (
          <React.Fragment key={`${note.midi}-${index}`}>
            {index === 0 && <Line x1={x - 10} y1={y} x2={x + 10} y2={y} stroke={notesColor.muted} strokeWidth={1} />}
            <Line x1={stemX} y1={y} x2={stemX} y2={stemY} stroke={notesColor.white} strokeWidth={1.5} />
            <Ellipse
              cx={x}
              cy={y}
              rx={6}
              ry={4}
              fill={notesColor.gold}
              stroke={notesColor.gold}
              transform={`rotate(-20 ${x} ${y})`}
            />
            <SvgText x={x} y={160} fill={notesColor.gold} fontSize="8" textAnchor="middle">
              {formatNoteName(note)}
            </SvgText>
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
