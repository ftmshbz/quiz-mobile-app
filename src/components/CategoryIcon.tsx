import React from 'react';
import { Image, Text } from 'react-native';
import { Category } from '../types';

type Props = {
  category: Category;
  size: number;
};

export function CategoryIcon({ category, size }: Props) {
  if (category.iconImage) {
    return (
      <Image
        source={category.iconImage}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
        }}
      />
    );
  }

  return <Text style={{ fontSize: size }}>{category.icon}</Text>;
}
