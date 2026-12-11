import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CategoryIcon } from '../components/CategoryIcon';
import { OptionButton } from '../components/OptionButton';
import { Category, Option, Question } from '../types';

type Props = {
  category: Category;
  questions: Question[];
  groupNumber: number;
  totalGroups: number;
  onFinish: (score: number, total: number, wrong: number, unanswered: number) => void;
  onBack: () => void;
};

const GROUP_SECONDS = 8 * 60;

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function QuizScreen({ category, questions, groupNumber, totalGroups, onFinish, onBack }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Option | null>(null);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(GROUP_SECONDS);

  const scoreRef = useRef(0);
  const wrongRef = useRef(0);
  const indexRef = useRef(0);
  const selectedRef = useRef<Option | null>(null);
  const finishedRef = useRef(false);

  const question = questions[index];
  const total = questions.length;
  const locked = selected !== null;
  const progress = useMemo(() => (total === 0 ? 0 : ((index + 1) / total) * 100), [index, total]);

  const finish = useCallback(
    (timedOut: boolean) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const unanswered = timedOut ? total - indexRef.current - (selectedRef.current ? 1 : 0) : 0;
      onFinish(scoreRef.current, total, wrongRef.current, unanswered);
    },
    [onFinish, total],
  );

  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) finish(true);
  }, [secondsLeft, finish]);

  const handleSelect = (option: Option) => {
    if (locked) return;
    selectedRef.current = option;
    setSelected(option);
    if (option.isCorrect) {
      scoreRef.current += 1;
      setScore((s) => s + 1);
    } else {
      wrongRef.current += 1;
      setWrong((w) => w + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < total) {
      const nextIndex = index + 1;
      indexRef.current = nextIndex;
      selectedRef.current = null;
      setIndex(nextIndex);
      setSelected(null);
    } else {
      finish(false);
    }
  };

  if (!question) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.question}>Soru bulunamadı.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Pressable onPress={onBack} hitSlop={8}>
            <Text style={styles.back}>← Kategoriler</Text>
          </Pressable>
          <View style={styles.topMeta}>
            <Text style={[styles.timer, secondsLeft <= 60 && styles.timerWarn]}>⏱ {formatTime(secondsLeft)}</Text>
            <Text style={styles.counter}>{index + 1}/{total}</Text>
          </View>
        </View>

        <View style={styles.categoryRow}>
          <View style={styles.categoryIcon}>
            <CategoryIcon category={category} size={18} />
          </View>
          <Text style={styles.category}>{category.name}</Text>
        </View>
        <Text style={styles.group}>Bölüm {groupNumber} / {totalGroups}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>Doğru: {score}</Text>
          <Text style={[styles.meta, wrong > 2 && styles.metaWarn]}>Yanlış: {wrong}</Text>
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
            <Text style={styles.nextText}>{index + 1 < total ? 'Sonraki Soru' : 'Bölümü Bitir'}</Text>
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
  topMeta: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { color: '#2563EB', fontSize: 14, fontWeight: '600' },
  timer: { color: '#0F766E', fontSize: 14, fontWeight: '700' },
  timerWarn: { color: '#DC2626' },
  counter: { color: '#64748B', fontSize: 14, fontWeight: '600' },
  categoryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  categoryIcon: { marginRight: 6 },
  category: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  group: { fontSize: 13, color: '#64748B', fontWeight: '600', marginBottom: 8 },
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
