import React, { useMemo, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { OptionButton } from '../components/OptionButton';
import { Category, Option } from '../types';

type Props = {
  category: Category;
  onFinish: (score: number, total: number, wrong: number) => void;
  onBack: () => void;
};

export function QuizScreen({ category, onFinish, onBack }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Option | null>(null);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);

  const question = category.questions[index];
  const total = category.questions.length;
  const locked = selected !== null;
  const progress = useMemo(() => ((index + 1) / total) * 100, [index, total]);

  const handleSelect = (option: Option) => {
    if (locked) return;
    setSelected(option);
    if (option.isCorrect) {
      setScore((s) => s + 1);
    } else {
      setWrong((w) => w + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      onFinish(score, total, wrong);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Pressable onPress={onBack} hitSlop={8}>
            <Text style={styles.back}>← Kategoriler</Text>
          </Pressable>
          <Text style={styles.counter}>{index + 1}/{total}</Text>
        </View>

        <Text style={styles.category}>{category.icon} {category.name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>Doğru: {score}</Text>
          <Text style={[styles.meta, wrong > 3 && styles.metaWarn]}>Yanlış: {wrong}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.question}>{question.text}</Text>
          {question.options.map((opt) => (
            <OptionButton
              key={opt.id}
              option={opt}
              selected={selected?.id === opt.id}
              locked={locked}
              onPress={handleSelect}
            />
          ))}
        </View>

        {locked && (
          <Pressable style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextText}>{index + 1 < total ? 'Sonraki Soru' : 'Sonucu Gör'}</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F1F5F9' },
  container: { flex: 1, padding: 20 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  back: { color: '#2563EB', fontSize: 14, fontWeight: '600' },
  counter: { color: '#64748B', fontSize: 14, fontWeight: '600' },
  category: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  metaRow: { flexDirection: 'row', gap: 16, marginBottom: 10 },
  meta: { fontSize: 13, color: '#475569', fontWeight: '600' },
  metaWarn: { color: '#DC2626' },
  progressTrack: { height: 8, backgroundColor: '#E2E8F0', borderRadius: 99, overflow: 'hidden', marginBottom: 18 },
  progressFill: { height: '100%', backgroundColor: '#0F766E' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  question: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginBottom: 18, lineHeight: 26 },
  nextBtn: { marginTop: 18, backgroundColor: '#1E3A5F', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  nextText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
