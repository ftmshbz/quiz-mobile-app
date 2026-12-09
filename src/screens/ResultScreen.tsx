import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Category } from '../types';

type Props = {
  category: Category;
  score: number;
  total: number;
  onRetry: () => void;
  onHome: () => void;
};

export function ResultScreen({ category, score, total, onRetry, onHome }: Props) {
  const percent = Math.round((score / total) * 100);
  const message = percent === 100 ? 'Mukemmel!' : percent >= 60 ? 'Iyi is!' : 'Tekrar dene!';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.icon}>{category.icon}</Text>
        <Text style={styles.title}>Test Tamamlandi</Text>
        <Text style={styles.category}>{category.name}</Text>

        <View style={styles.scoreBox}>
          <Text style={styles.score}>{score} / {total}</Text>
          <Text style={styles.percent}>%{percent}</Text>
          <Text style={styles.message}>{message}</Text>
        </View>

        <Pressable style={styles.primary} onPress={onRetry}>
          <Text style={styles.primaryText}>Tekrar Dene</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={onHome}>
          <Text style={styles.secondaryText}>Kategorilere Don</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F1F5F9' },
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '800', color: '#0F172A' },
  category: { fontSize: 15, color: '#64748B', marginTop: 6, marginBottom: 24 },
  scoreBox: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 28, alignItems: 'center', marginBottom: 24, elevation: 2 },
  score: { fontSize: 36, fontWeight: '800', color: '#1E3A5F' },
  percent: { fontSize: 20, fontWeight: '700', color: '#0F766E', marginTop: 6 },
  message: { fontSize: 16, color: '#475569', marginTop: 10 },
  primary: { width: '100%', backgroundColor: '#1E3A5F', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondary: { width: '100%', borderWidth: 1, borderColor: '#CBD5E1', paddingVertical: 14, borderRadius: 10, alignItems: 'center', backgroundColor: '#FFFFFF' },
  secondaryText: { color: '#1E293B', fontSize: 16, fontWeight: '600' },
});
