import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Category } from '../types';

type Props = {
  category: Category;
  score: number;
  total: number;
  wrong: number;
  adWatched: boolean;
  onWatchAd: () => void;
  onRetry: () => void;
  onHome: () => void;
};

export function ResultScreen({ category, score, total, wrong, adWatched, onWatchAd, onRetry, onHome }: Props) {
  const percent = Math.round((score / total) * 100);
  const locked = wrong > 3 && !adWatched;
  const message = percent === 100 ? 'Mükemmel!' : percent >= 60 ? 'İyi iş!' : 'Tekrar dene!';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.icon}>{category.icon}</Text>
        <Text style={styles.title}>Test Tamamlandı</Text>
        <Text style={styles.category}>{category.name}</Text>

        <View style={styles.scoreBox}>
          <Text style={styles.score}>{score} / {total}</Text>
          <Text style={styles.percent}>%{percent}</Text>
          <Text style={styles.wrong}>Yanlış: {wrong}</Text>
          <Text style={styles.message}>{message}</Text>
        </View>

        {locked && (
          <View style={styles.lockBox}>
            <Text style={styles.lockTitle}>3'ten fazla yanlış yaptın</Text>
            <Text style={styles.lockText}>Diğer teste geçmek için 15 sn reklam izle.</Text>
            <Pressable style={styles.adBtn} onPress={onWatchAd}>
              <Text style={styles.adBtnText}>15 sn Reklam İzle</Text>
            </Pressable>
          </View>
        )}

        {adWatched && wrong > 3 && (
          <Text style={styles.unlocked}>Reklam izlendi, diğer testlere geçebilirsin.</Text>
        )}

        <Pressable style={styles.primary} onPress={onRetry}>
          <Text style={styles.primaryText}>Tekrar Dene</Text>
        </Pressable>
        <Pressable style={[styles.secondary, locked && styles.disabled]} onPress={onHome} disabled={locked}>
          <Text style={[styles.secondaryText, locked && styles.disabledText]}>
            {locked ? 'Kategorilere Dön (Kilitli)' : 'Kategorilere Dön'}
          </Text>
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
  scoreBox: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 28, alignItems: 'center', marginBottom: 16, elevation: 2 },
  score: { fontSize: 36, fontWeight: '800', color: '#1E3A5F' },
  percent: { fontSize: 20, fontWeight: '700', color: '#0F766E', marginTop: 6 },
  wrong: { fontSize: 15, color: '#DC2626', marginTop: 8, fontWeight: '600' },
  message: { fontSize: 16, color: '#475569', marginTop: 10 },
  lockBox: { width: '100%', backgroundColor: '#FEF2F2', borderColor: '#FECACA', borderWidth: 1, borderRadius: 12, padding: 16, marginBottom: 16, alignItems: 'center' },
  lockTitle: { color: '#B91C1C', fontWeight: '700', fontSize: 15, marginBottom: 4 },
  lockText: { color: '#7F1D1D', fontSize: 13, marginBottom: 12, textAlign: 'center' },
  adBtn: { backgroundColor: '#F59E0B', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  adBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  unlocked: { color: '#16A34A', fontWeight: '600', marginBottom: 12 },
  primary: { width: '100%', backgroundColor: '#1E3A5F', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondary: { width: '100%', borderWidth: 1, borderColor: '#CBD5E1', paddingVertical: 14, borderRadius: 10, alignItems: 'center', backgroundColor: '#FFFFFF' },
  secondaryText: { color: '#1E293B', fontSize: 16, fontWeight: '600' },
  disabled: { opacity: 0.5 },
  disabledText: { color: '#94A3B8' },
});
