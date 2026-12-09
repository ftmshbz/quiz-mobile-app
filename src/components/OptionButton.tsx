import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Option } from '../types';

type Props = {
  option: Option;
  selected: boolean;
  locked: boolean;
  onPress: (option: Option) => void;
};

export function OptionButton({ option, selected, locked, onPress }: Props) {
  const showCorrect = locked && option.isCorrect;
  const showWrong = locked && selected && !option.isCorrect;

  return (
    <Pressable
      disabled={locked}
      onPress={() => onPress(option)}
      style={[
        styles.btn,
        selected && !locked && styles.selected,
        showCorrect && styles.correct,
        showWrong && styles.wrong,
      ]}
    >
      <Text style={[styles.text, (showCorrect || showWrong) && styles.textOnColor]}>
        {option.text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  selected: { borderColor: '#2563EB', backgroundColor: '#EFF6FF' },
  correct: { borderColor: '#16A34A', backgroundColor: '#16A34A' },
  wrong: { borderColor: '#DC2626', backgroundColor: '#DC2626' },
  text: { fontSize: 15, color: '#1E293B' },
  textOnColor: { color: '#FFFFFF', fontWeight: '600' },
});
