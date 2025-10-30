
export interface Lesson {
  title: string;
  description: string;
}

export interface Week {
  id: number;
  title: string;
  lessons: Lesson[];
}

export interface FaqItem {
    question: string;
    answer: string;
}
