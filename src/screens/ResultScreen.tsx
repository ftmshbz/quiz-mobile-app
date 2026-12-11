import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CategoryIcon } from '../components/CategoryIcon';
import { Category } from '../types';

type Props = {
  category: Category;
  score: number;
  total: number;
  wrong: number;
  unanswered: number;
  groupNumber: number;
  totalGroups: number;
  onNext: () => void;
  onRetry: () => void;
  onHome: () => void;
};

export function ResultScreen({
  category,
  score,
  total,
  wrong,
  unanswered,
  groupNumber,
  totalGroups,
  onNext,
  onRetry,
  onHome,
}: Props) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const isLastGroup = groupNumber >= totalGroups;
  const message = isLastGroup
    ? 'Tüm bölümler tamamlandı!'
    : percent === 100
      ? 'Mükemmel!'
      : percent >= 60
        ? 'İyi iş!'
        : 'Sonraki bölümde daha iyisini yap!';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.icon}>
          <CategoryIcon category={category} size={56} />
        </View>
        <Text style={styles.title}>{isLastGroup ? 'Test Tamamlandı' : 'Bölüm Tamamlandı'}</Text>
        <Text style={styles.category}>{category.name}</Text>
        <Text style={styles.group}>Bölüm {groupNumber} / {totalGroups}</Text>

        <View style={styles.scoreBox}>
          <Text style={styles.score}>{score} / {total}</Text>
          <Text style={styles.percent}>%{percent}</Text>
          <Text style={styles.wrong}>Yanlış: {wrong}</Text>
          {unanswered > 0 && <Text style={styles.unanswered}>Boş: {unanswered}</Text>}
          <Text style={styles.message}>{message}</Text>
        </View>

        <Pressable style={styles.primary} onPress={isLastGroup ? onHome : onNext}>
          <Text style={styles.primaryText}>
            {isLastGroup ? 'Kategorilere Dön' : 'Sonraki Bölüme Geç'}
          </Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={onRetry}>
          <Text style={styles.secondaryText}>Tekrar Dene</Text>
        </Pressable>
        {!isLastGroup && (
          <Pressable style={styles.linkBtn} onPress={onHome}>
            <Text style={styles.linkText}>Kategorilere Dön</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F1F5F9' },
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  icon: { marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '800', color: '#0F172A' },
  category: { fontSize: 15, color: '#64748B', marginTop: 6 },
  group: { fontSize: 14, color: '#0F766E', fontWeight: '700', marginTop: 4, marginBottom: 24 },
  scoreBox: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 28, alignItems: 'center', marginBottom: 16, elevation: 2 },
  score: { fontSize: 36, fontWeight: '800', color: '#1E3A5F' },
  percent: { fontSize: 20, fontWeight: '700', color: '#0F766E', marginTop: 6 },
  wrong: { fontSize: 15, color: '#DC2626', marginTop: 8, fontWeight: '600' },
  unanswered: { fontSize: 14, color: '#B45309', marginTop: 4, fontWeight: '600' },
  message: { fontSize: 16, color: '#475569', marginTop: 10, textAlign: 'center' },
  primary: { width: '100%', backgroundColor: '#1E3A5F', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondary: { width: '100%', borderWidth: 1, borderColor: '#CBD5E1', paddingVertical: 14, borderRadius: 10, alignItems: 'center', backgroundColor: '#FFFFFF' },
  secondaryText: { color: '#1E293B', fontSize: 16, fontWeight: '600' },
  linkBtn: { marginTop: 14, paddingVertical: 6 },
  linkText: { color: '#64748B', fontSize: 14, fontWeight: '600' },
});
