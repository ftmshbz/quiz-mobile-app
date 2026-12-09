import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

type Props = {
  seconds?: number;
  onComplete: () => void;
};

export function AdScreen({ seconds = 15, onComplete }: Props) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (left <= 0) {
      onComplete();
      return;
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left, onComplete]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.badge}>REKLAM</Text>
        <View style={styles.card}>
          <Text style={styles.title}>Sponsorlu Mesaj</Text>
          <Text style={styles.body}>Bu alan reklam entegrasyonu için ayrılmıştır.</Text>
          <Text style={styles.timer}>{left} sn</Text>
          <Text style={styles.hint}>Süre bitince otomatik devam eder</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0F172A' },
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  badge: { color: '#FBBF24', fontWeight: '800', letterSpacing: 2, marginBottom: 16 },
  card: { width: '100%', backgroundColor: '#1E293B', borderRadius: 16, padding: 28, alignItems: 'center' },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 8 },
  body: { color: '#CBD5E1', fontSize: 14, textAlign: 'center', marginBottom: 20 },
  timer: { color: '#FBBF24', fontSize: 40, fontWeight: '800' },
  hint: { color: '#94A3B8', fontSize: 12, marginTop: 10 },
});
