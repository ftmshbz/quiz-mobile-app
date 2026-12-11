import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Category, Question } from './src/types';
import { CategoryScreen } from './src/screens/CategoryScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { ResultScreen } from './src/screens/ResultScreen';

const GROUP_SIZE = 15;

type QuizSession = {
  category: Category;
  groups: Question[][];
  groupIndex: number;
};

type Screen =
  | { name: 'categories' }
  | { name: 'quiz'; session: QuizSession }
  | {
      name: 'result';
      session: QuizSession;
      score: number;
      total: number;
      wrong: number;
      unanswered: number;
    };

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function createSession(category: Category): QuizSession {
  const questions = shuffle(category.questions);
  const groups: Question[][] = [];
  for (let i = 0; i < questions.length; i += GROUP_SIZE) {
    groups.push(questions.slice(i, i + GROUP_SIZE));
  }
  return { category, groups, groupIndex: 0 };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'categories' });

  if (screen.name === 'quiz') {
    const { session } = screen;
    return (
      <>
        <StatusBar style="dark" />
        <QuizScreen
          category={session.category}
          questions={session.groups[session.groupIndex] ?? []}
          groupNumber={session.groupIndex + 1}
          totalGroups={session.groups.length}
          onBack={() => setScreen({ name: 'categories' })}
          onFinish={(score, total, wrong, unanswered) =>
            setScreen({ name: 'result', session, score, total, wrong, unanswered })
          }
        />
      </>
    );
  }

  if (screen.name === 'result') {
    const { session } = screen;
    const isLastGroup = session.groupIndex + 1 >= session.groups.length;
    return (
      <>
        <StatusBar style="dark" />
        <ResultScreen
          category={session.category}
          score={screen.score}
          total={screen.total}
          wrong={screen.wrong}
          unanswered={screen.unanswered}
          groupNumber={session.groupIndex + 1}
          totalGroups={session.groups.length}
          onNext={() => {
            if (isLastGroup) {
              setScreen({ name: 'categories' });
            } else {
              setScreen({
                name: 'quiz',
                session: { ...session, groupIndex: session.groupIndex + 1 },
              });
            }
          }}
          onRetry={() => setScreen({ name: 'quiz', session: createSession(session.category) })}
          onHome={() => setScreen({ name: 'categories' })}
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <CategoryScreen
        onSelectCategory={(category) => setScreen({ name: 'quiz', session: createSession(category) })}
      />
    </>
  );
}
