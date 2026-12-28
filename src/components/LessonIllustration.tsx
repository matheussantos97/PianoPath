import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';
import { LessonVisual } from '../data/lessonContent';

const colors = {
  purple: '#8B7CF6',
  blue: '#62A8FF',
  gold: '#F3C969',
  red: '#F48A98',
  ink: '#282A34',
  muted: '#A9AFC0',
  white: '#F6F7FB',
};

const noteNames = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó'];

function KeyboardDiagram({ highlightSemitones = false }: { highlightSemitones?: boolean }) {
  const x0 = 10;
  const keyWidth = 37;
  const blackAfter = [0, 1, 3, 4, 5];
  return (
    <Svg width="100%" height={highlightSemitones ? 164 : 148} viewBox={`0 0 318 ${highlightSemitones ? 164 : 148}`}>
      <SvgText x="10" y="16" fill={colors.white} fontSize="11" fontWeight="bold">
        {highlightSemitones ? 'Tom = 2 semitons • semitom = 1 passo' : 'O padrão se repete a cada oitava'}
      </SvgText>
      {noteNames.map((note, index) => {
        const x = x0 + index * keyWidth;
        const isOctaveStart = index === 0 || index === 7;
        return (
          <React.Fragment key={`${note}-${index}`}>
            <Rect
              x={x}
              y={28}
              width={keyWidth - 2}
              height={92}
              rx={3}
              fill={isOctaveStart ? '#E9E4FF' : '#FFFFFF'}
              stroke="#A9AFC0"
              strokeWidth={1}
            />
            <SvgText
              x={x + (keyWidth - 2) / 2}
              y={137}
              fill={isOctaveStart ? colors.purple : colors.ink}
              fontSize="9"
              fontWeight={isOctaveStart ? 'bold' : 'normal'}
              textAnchor="middle"
            >
              {note}
            </SvgText>
          </React.Fragment>
        );
      })}
      {blackAfter.map((whiteIndex) => {
        const x = x0 + (whiteIndex + 1) * keyWidth - 9;
        const isHighlighted = highlightSemitones && (whiteIndex === 0 || whiteIndex === 1);
        return (
          <Rect
            key={whiteIndex}
            x={x}
            y={28}
            width={18}
            height={57}
            rx={2}
            fill={isHighlighted ? colors.gold : colors.ink}
            stroke="#0E1016"
            strokeWidth={1}
          />
        );
      })}
      {!highlightSemitones && (
        <Line x1={x0 + keyWidth} y1={26} x2={x0 + keyWidth * 7} y2={26} stroke={colors.purple} strokeWidth={2} />
      )}
      {highlightSemitones && (
        <SvgText x="10" y="158" fill={colors.muted} fontSize="9">
          Dó–Ré: 2 semitons • Mi–Fá: 1 semitom
        </SvgText>
      )}
    </Svg>
  );
}

function StaffDiagram({ bass = false }: { bass?: boolean }) {
  const linesY = [35, 49, 63, 77, 91];
  const labels = bass ? ['Lá', 'Fá', 'Ré', 'Si', 'Sol'] : ['Fá', 'Ré', 'Si', 'Sol', 'Mi'];
  return (
    <Svg width="100%" height={134} viewBox="0 0 318 134">
      <SvgText x="14" y="19" fill={colors.white} fontSize="13" fontWeight="bold">
        {bass ? 'Clave de fá • linhas de baixo para cima' : 'Clave de sol • linhas de baixo para cima'}
      </SvgText>
      {linesY.map((y, index) => (
        <React.Fragment key={y}>
          <Line x1={20} y1={y} x2={290} y2={y} stroke={colors.muted} strokeWidth={1} />
          <SvgText x={300} y={y + 4} fill={colors.muted} fontSize="10">{labels[index]}</SvgText>
        </React.Fragment>
      ))}
      <Circle cx={64} cy={bass ? 63 : 91} r={6} fill={colors.gold} />
      <Circle cx={106} cy={bass ? 49 : 77} r={6} fill={colors.blue} />
      <Circle cx={148} cy={bass ? 35 : 63} r={6} fill={colors.purple} />
      <SvgText x={35} y={119} fill={colors.muted} fontSize="10">linha</SvgText>
      <SvgText x={91} y={119} fill={colors.muted} fontSize="10">espaço</SvgText>
    </Svg>
  );
}

function RhythmDiagram() {
  return (
    <Svg width="100%" height={120} viewBox="0 0 318 120">
      <SvgText x="12" y="20" fill={colors.white} fontSize="12" fontWeight="bold">Durações em um compasso de 4 tempos</SvgText>
      {[0, 1, 2, 3].map((beat) => (
        <React.Fragment key={beat}>
          <Circle cx={43 + beat * 72} cy={63} r={18} fill={beat === 0 ? colors.purple : '#343849'} />
          <SvgText x={43 + beat * 72} y={67} fill={colors.white} fontSize="12" textAnchor="middle">{beat + 1}</SvgText>
        </React.Fragment>
      ))}
      <Line x1={43} y1={96} x2={259} y2={96} stroke={colors.gold} strokeWidth={3} />
      <SvgText x="151" y="115" fill={colors.muted} fontSize="10" textAnchor="middle">4 pulsos regulares</SvgText>
    </Svg>
  );
}

function HandDiagram() {
  const fingers = [
    { x: 64, y: 68, label: '1' },
    { x: 101, y: 42, label: '2' },
    { x: 139, y: 32, label: '3' },
    { x: 177, y: 39, label: '4' },
    { x: 215, y: 54, label: '5' },
  ];
  return (
    <Svg width="100%" height={142} viewBox="0 0 318 142">
      <SvgText x="12" y="19" fill={colors.white} fontSize="12" fontWeight="bold">Numeração dos dedos • polegar = 1</SvgText>
      <Rect x="53" y="67" width="178" height="52" rx="24" fill="#39364F" />
      {fingers.map((finger) => (
        <React.Fragment key={finger.label}>
          <Rect x={finger.x - 12} y={finger.y} width="24" height={119 - finger.y} rx="12" fill="#5A527A" />
          <Circle cx={finger.x} cy={finger.y} r={14} fill={colors.purple} />
          <SvgText x={finger.x} y={finger.y + 4} fill={colors.white} fontSize="11" fontWeight="bold" textAnchor="middle">
            {finger.label}
          </SvgText>
        </React.Fragment>
      ))}
    </Svg>
  );
}

function ScaleDiagram() {
  const notes = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó'];
  return (
    <Svg width="100%" height={128} viewBox="0 0 318 128">
      <SvgText x="12" y="19" fill={colors.white} fontSize="12" fontWeight="bold">Escala de Dó maior</SvgText>
      {notes.map((note, index) => {
        const x = 20 + index * 39;
        return (
          <React.Fragment key={`${note}-${index}`}>
            {index > 0 && <Line x1={x - 31} y1={65} x2={x - 10} y2={65} stroke={colors.muted} strokeWidth={2} />}
            <Circle cx={x} cy={65} r={15} fill={index === 3 || index === 7 ? colors.gold : colors.purple} />
            <SvgText x={x} y={69} fill={colors.white} fontSize="9" fontWeight="bold" textAnchor="middle">{note}</SvgText>
            {(index === 2 || index === 6) && <SvgText x={x + 19} y={105} fill={colors.gold} fontSize="8">semitom</SvgText>}
          </React.Fragment>
        );
      })}
      <SvgText x="12" y="119" fill={colors.muted} fontSize="9">Semitons: Mi–Fá e Si–Dó</SvgText>
    </Svg>
  );
}

function HandsTogetherDiagram() {
  return (
    <Svg width="100%" height={132} viewBox="0 0 318 132">
      <SvgText x="12" y="18" fill={colors.white} fontSize="12" fontWeight="bold">As mãos se encontram no mesmo pulso</SvgText>
      {[0, 1, 2, 3].map((beat) => {
        const x = 64 + beat * 62;
        return (
          <React.Fragment key={beat}>
            <Line x1={x} y1={34} x2={x} y2={111} stroke="#454A5A" strokeWidth={1} />
            <SvgText x={x} y={31} fill={colors.muted} fontSize="9" textAnchor="middle">{beat + 1}</SvgText>
            <Circle cx={x} cy={61} r={10} fill={colors.blue} />
            <Circle cx={x} cy={93} r={10} fill={beat % 2 === 0 ? colors.purple : '#39364F'} />
          </React.Fragment>
        );
      })}
      <SvgText x="6" y="64" fill={colors.blue} fontSize="8">MD</SvgText>
      <SvgText x="6" y="96" fill={colors.purple} fontSize="8">ME</SvgText>
      <SvgText x="294" y="64" fill={colors.muted} fontSize="8">melodia</SvgText>
      <SvgText x="294" y="96" fill={colors.muted} fontSize="8">base</SvgText>
    </Svg>
  );
}

function PedalDiagram() {
  return (
    <Svg width="100%" height={128} viewBox="0 0 318 128">
      <SvgText x="12" y="18" fill={colors.white} fontSize="12" fontWeight="bold">Troque o pedal quando o acorde mudar</SvgText>
      {[0, 1, 2, 3].map((beat) => {
        const x = 48 + beat * 72;
        return (
          <React.Fragment key={beat}>
            <Rect x={x - 25} y={39} width={50} height={34} rx={8} fill={beat < 2 ? '#39364F' : '#343849'} />
            <SvgText x={x} y={60} fill={colors.white} fontSize="10" textAnchor="middle">{beat < 2 ? 'Dó' : 'Sol'}</SvgText>
            <SvgText x={x} y={88} fill={colors.muted} fontSize="9" textAnchor="middle">acorde {beat < 2 ? '1' : '2'}</SvgText>
          </React.Fragment>
        );
      })}
      <Line x1={24} y1={108} x2={150} y2={108} stroke={colors.gold} strokeWidth={5} />
      <Line x1={168} y1={108} x2={294} y2={108} stroke={colors.gold} strokeWidth={5} />
      <SvgText x="159" y="122" fill={colors.muted} fontSize="8" textAnchor="middle">levante e pressione novamente na troca</SvgText>
    </Svg>
  );
}

function DynamicsDiagram() {
  return (
    <Svg width="100%" height={128} viewBox="0 0 318 128">
      <SvgText x="12" y="18" fill={colors.white} fontSize="12" fontWeight="bold">Crescendo: aumente a intensidade gradualmente</SvgText>
      <Line x1={35} y1={88} x2={280} y2={42} stroke={colors.purple} strokeWidth={4} />
      <Circle cx={35} cy={88} r={6} fill={colors.blue} />
      <Circle cx={158} cy={65} r={6} fill={colors.gold} />
      <Circle cx={280} cy={42} r={6} fill={colors.red} />
      <SvgText x="35" y="108" fill={colors.muted} fontSize="10" textAnchor="middle">suave</SvgText>
      <SvgText x="158" y="84" fill={colors.muted} fontSize="10" textAnchor="middle">crescendo</SvgText>
      <SvgText x="280" y="62" fill={colors.muted} fontSize="10" textAnchor="middle">mais intenso</SvgText>
    </Svg>
  );
}

function PostureDiagram() {
  return (
    <Svg width="100%" height={148} viewBox="0 0 318 148">
      <SvgText x="12" y="18" fill={colors.white} fontSize="12" fontWeight="bold">Apoio equilibrado, sem rigidez</SvgText>
      <Circle cx={100} cy={48} r={13} fill={colors.gold} />
      <Line x1={100} y1={61} x2={104} y2={104} stroke={colors.purple} strokeWidth={7} strokeLinecap="round" />
      <Line x1={103} y1={73} x2={159} y2={82} stroke={colors.purple} strokeWidth={5} strokeLinecap="round" />
      <Line x1={159} y1={82} x2={205} y2={81} stroke={colors.purple} strokeWidth={5} strokeLinecap="round" />
      <Line x1={103} y1={102} x2={124} y2={132} stroke={colors.blue} strokeWidth={5} strokeLinecap="round" />
      <Line x1={124} y1={132} x2={163} y2={132} stroke={colors.blue} strokeWidth={5} strokeLinecap="round" />
      <Line x1={104} y1={104} x2={91} y2={132} stroke={colors.blue} strokeWidth={5} strokeLinecap="round" />
      <Line x1={91} y1={132} x2={69} y2={132} stroke={colors.blue} strokeWidth={5} strokeLinecap="round" />
      <Line x1={53} y1={107} x2={135} y2={107} stroke={colors.muted} strokeWidth={4} />
      <Line x1={181} y1={93} x2={291} y2={93} stroke={colors.white} strokeWidth={7} />
      <Line x1={203} y1={93} x2={203} y2={112} stroke={colors.muted} strokeWidth={2} />
      <Line x1={224} y1={93} x2={224} y2={112} stroke={colors.muted} strokeWidth={2} />
      <Line x1={245} y1={93} x2={245} y2={112} stroke={colors.muted} strokeWidth={2} />
      <SvgText x="180" y="128" fill={colors.muted} fontSize="9">antebraços confortáveis</SvgText>
    </Svg>
  );
}

function ArpeggioDiagram() {
  const notes = [
    { x: 34, y: 91, name: 'Dó' },
    { x: 112, y: 72, name: 'Mi' },
    { x: 190, y: 52, name: 'Sol' },
    { x: 268, y: 32, name: 'Dó' },
  ];
  return (
    <Svg width="100%" height={128} viewBox="0 0 318 128">
      <SvgText x="12" y="18" fill={colors.white} fontSize="12" fontWeight="bold">Arpejo de Dó maior • toque uma nota por vez</SvgText>
      {notes.map((note, index) => (
        <React.Fragment key={`${note.name}-${index}`}>
          {index > 0 && <Line x1={notes[index - 1].x + 13} y1={notes[index - 1].y - 3} x2={note.x - 13} y2={note.y + 3} stroke={colors.muted} strokeWidth={2} />}
          <Circle cx={note.x} cy={note.y} r={13} fill={colors.purple} />
          <SvgText x={note.x} y={note.y + 4} fill={colors.white} fontSize="9" fontWeight="bold" textAnchor="middle">{note.name}</SvgText>
        </React.Fragment>
      ))}
      <SvgText x="159" y="119" fill={colors.muted} fontSize="9" textAnchor="middle">fundamental → terça → quinta → oitava</SvgText>
    </Svg>
  );
}

function IntervalDiagram() {
  return (
    <Svg width="100%" height={122} viewBox="0 0 318 122">
      <SvgText x="12" y="20" fill={colors.white} fontSize="12" fontWeight="bold">Semitom = passo para a tecla vizinha</SvgText>
      {[0, 1, 2, 3, 4, 5].map((step) => (
        <React.Fragment key={step}>
          <Rect x={20 + step * 42} y={42} width={40} height={47} rx={3} fill={step === 0 ? colors.purple : step === 2 ? colors.gold : '#FFFFFF'} />
          <SvgText x={40 + step * 42} y={108} fill={colors.muted} fontSize="10" textAnchor="middle">
            {step === 0 ? 'Dó' : step === 2 ? 'Ré' : `${step} st`}
          </SvgText>
        </React.Fragment>
      ))}
      <Line x1={64} y1={36} x2={142} y2={36} stroke={colors.blue} strokeWidth={2} />
    </Svg>
  );
}

function TriadDiagram() {
  return (
    <Svg width="100%" height={120} viewBox="0 0 318 120">
      <SvgText x="12" y="20" fill={colors.white} fontSize="12" fontWeight="bold">Tríade maior • fundamental, terça e quinta</SvgText>
      {[
        { x: 65, label: 'Dó', degree: '1' },
        { x: 159, label: 'Mi', degree: '3' },
        { x: 253, label: 'Sol', degree: '5' },
      ].map((note) => (
        <React.Fragment key={note.label}>
          <Circle cx={note.x} cy={65} r={24} fill={colors.purple} />
          <SvgText x={note.x} y={69} fill={colors.white} fontSize="12" fontWeight="bold" textAnchor="middle">{note.label}</SvgText>
          <SvgText x={note.x} y={108} fill={colors.gold} fontSize="11" textAnchor="middle">grau {note.degree}</SvgText>
        </React.Fragment>
      ))}
      <Line x1={90} y1={65} x2={134} y2={65} stroke={colors.muted} strokeWidth={2} />
      <Line x1={184} y1={65} x2={228} y2={65} stroke={colors.muted} strokeWidth={2} />
    </Svg>
  );
}

function Illustration({ visual }: { visual: LessonVisual }) {
  const keyboard = visual === 'keyboard-octave' || visual === 'keyboard-notes';
  return (
    <View style={styles.container}>
      {visual === 'keyboard-octave' && <KeyboardDiagram />}
      {visual === 'keyboard-notes' && <KeyboardDiagram highlightSemitones />}
      {visual === 'intervals' && <IntervalDiagram />}
      {visual === 'treble-clef' && <StaffDiagram />}
      {visual === 'bass-clef' && <StaffDiagram bass />}
      {visual === 'rhythm' && <RhythmDiagram />}
      {visual === 'fingers' && <HandDiagram />}
      {visual === 'triad' && <TriadDiagram />}
      {visual === 'major-scale' && <ScaleDiagram />}
      {visual === 'hands-together' && <HandsTogetherDiagram />}
      {visual === 'pedal' && <PedalDiagram />}
      {visual === 'dynamics' && <DynamicsDiagram />}
      {visual === 'posture' && <PostureDiagram />}
      {visual === 'arpeggio' && <ArpeggioDiagram />}
      {keyboard && (
        <Text style={styles.caption}>
          {visual === 'keyboard-octave'
            ? 'Uma oitava vai de Dó até o próximo Dó: 12 semitons.'
            : 'As teclas douradas mostram Dó sustenido e Ré sustenido.'}
        </Text>
      )}
    </View>
  );
}

export default Illustration;

const styles = StyleSheet.create({
  container: { backgroundColor: '#11141D', borderRadius: 14, padding: 8, marginTop: 8, marginBottom: 8 },
  caption: { color: colors.muted, fontSize: 12, lineHeight: 18, paddingHorizontal: 4, paddingBottom: 4 },
});
