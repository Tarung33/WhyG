export interface QuestionItem {
  id: string;
  question: string;
  category: 'product' | 'philosophy' | 'system' | 'daily';
  isWhyGExploring?: boolean;
  votes: number;
  author?: string;
}

export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 'q1',
    question: 'Why do we know where we want to go, but still get lost learning how to get there?',
    category: 'product',
    isWhyGExploring: true,
    votes: 482,
    author: 'WhyG Research (Vyatra 001)'
  },
  {
    id: 'q2',
    question: 'Why do forms ask for the same information twice across different government services?',
    category: 'system',
    isWhyGExploring: true,
    votes: 319,
    author: 'Anonymous Thinker'
  },
  {
    id: 'q3',
    question: 'Why does online learning have only one fixed speed for every brain?',
    category: 'product',
    isWhyGExploring: true,
    votes: 564,
    author: 'Vyatra Team'
  },
  {
    id: 'q4',
    question: 'Why do passwords still exist when we carry biometrics in our hands everywhere?',
    category: 'system',
    isWhyGExploring: false,
    votes: 210,
    author: 'Security Observer'
  },
  {
    id: 'q5',
    question: 'Why do we wait for computers to process things they already calculated earlier?',
    category: 'daily',
    isWhyGExploring: false,
    votes: 198,
    author: 'Dev Curiosity'
  },
  {
    id: 'q6',
    question: 'Why do software subscriptions charge for features 95% of users never touch?',
    category: 'daily',
    isWhyGExploring: true,
    votes: 742,
    author: 'Product Skeptic'
  },
  {
    id: 'q7',
    question: 'Why is standard documentation written for machines instead of human context?',
    category: 'philosophy',
    isWhyGExploring: false,
    votes: 156,
    author: 'Curious Mind'
  }
];
