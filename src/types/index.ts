export type Option = {
  id: string;
  text: string;
  isCorrect: boolean;
};

export type Question = {
  id: string;
  text: string;
  options: Option[];
  explanation?: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
  questions: Question[];
};

export type AnswerRecord = {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
};
