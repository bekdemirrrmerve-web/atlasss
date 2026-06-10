export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  topics: Topic[];
  examTypes: string[];
}

export interface Topic {
  id: string;
  name: string;
  content: string;
  formulas?: Formula[];
  examples?: Example[];
  examFrequency?: 'high' | 'medium' | 'low';
}

export interface Formula {
  id: string;
  name: string;
  formula: string;
  description: string;
  example: string;
  category: string;
}

export interface Example {
  id: string;
  question: string;
  solution: string;
  hint: string;
  difficulty: 'easy' | 'medium' | 'hard';
  examType: string;
  formulaHint?: string;
}

export interface Question {
  id: string;
  subject: string;
  topic: string;
  question: string;
  options?: string[];
  answer: string;
  solution: string;
  difficulty: 'easy' | 'medium' | 'hard';
  examType: string;
  year?: string;
  formulaHint?: string;
}

export interface StudyPlan {
  id: string;
  title: string;
  tasks: StudyTask[];
  createdAt: string;
}

export interface StudyTask {
  id: string;
  subject: string;
  topic: string;
  duration: number;
  completed: boolean;
  date: string;
}

export interface MemoryTechnique {
  id: string;
  name: string;
  description: string;
  steps: string[];
  science: string;
  example: string;
  category: 'nöroloji' | 'psikoloji' | 'genel';
}

export interface ExamTip {
  id: string;
  examType: string;
  category: string;
  title: string;
  content: string;
  strategies: string[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  subject: string;
  topic: string;
}
