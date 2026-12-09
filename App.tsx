import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Category } from './src/types';
import { CategoryScreen } from './src/screens/CategoryScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { AdScreen } from './src/screens/AdScreen';

type Screen =
  | { name: 'categories' }
  | { name: 'quiz'; category: Category }
  | { name: 'result'; category: Category; score: number; total: number; wrong: number; adWatched: boolean }
  | { name: 'ad'; category: Category; score: number; total: number; wrong: number };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'categories' });

  if (screen.name === 'quiz') {
    return (
      <>
        <StatusBar style="dark" />
        <QuizScreen
          category={screen.category}
          onBack={() => setScreen({ name: 'categories' })}
          onFinish={(score, total, wrong) =>
            setScreen({ name: 'result', category: screen.category, score, total, wrong, adWatched: false })
          }
        />
      </>
    );
  }

  if (screen.name === 'result') {
    return (
      <>
        <StatusBar style="dark" />
        <ResultScreen
          category={screen.category}
          score={screen.score}
          total={screen.total}
          wrong={screen.wrong}
          adWatched={screen.adWatched}
          onWatchAd={() =>
            setScreen({
              name: 'ad',
              category: screen.category,
              score: screen.score,
              total: screen.total,
              wrong: screen.wrong,
            })
          }
          onRetry={() => setScreen({ name: 'quiz', category: screen.category })}
          onHome={() => setScreen({ name: 'categories' })}
        />
      </>
    );
  }

  if (screen.name === 'ad') {
    return (
      <>
        <StatusBar style="light" />
        <AdScreen
          seconds={15}
          onComplete={() =>
            setScreen({
              name: 'result',
              category: screen.category,
              score: screen.score,
              total: screen.total,
              wrong: screen.wrong,
              adWatched: true,
            })
          }
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <CategoryScreen onSelectCategory={(category) => setScreen({ name: 'quiz', category })} />
    </>
  );
}
