import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Category } from '../types';
import { CategoryIcon } from './CategoryIcon';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={() => onPress(category)}>
      <View style={styles.icon}>
        <CategoryIcon category={category} size={32} />
      </View>
      <View style={styles.body}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.desc}>{category.description}</Text>
        <Text style={styles.meta}>{category.questions.length} soru</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  pressed: { opacity: 0.85 },
  icon: { width: 32, height: 32, marginRight: 14, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  name: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  desc: { fontSize: 13, color: '#64748B', marginTop: 2 },
  meta: { fontSize: 12, color: '#0F766E', marginTop: 6, fontWeight: '600' },
});
