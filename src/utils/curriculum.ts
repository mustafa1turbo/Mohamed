export type LessonCategory = 'all' | 'lectures' | 'alkenes-benzene' | 'workshops';

export type CoverKey =
  | 'lec1'
  | 'lec2'
  | 'lec3'
  | 'lec4'
  | 'lec5'
  | 'lec6'
  | 'workshop1'
  | 'lec12'
  | 'workshopHalf'
  | 'benzene1'
  | 'workshop3Part2';

export interface LessonItem {
  id: string;
  orderLabel: string;
  title: string;
  officialChannelTitle: string;
  subtitle: string;
  youtubeUrl: string;
  youtubeId: string;
  category: Exclude<LessonCategory, 'all'>;
  categoryLabel: string;
  unitName: string;
  keyTopics: string[];
  featuredFormula: string;
  coverKey: CoverKey;
}

export interface QuizQuestion {
  id: string;
  lessonId: string;
  topic: string;
  prompt: string;
  formula?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReactionStep {
  id: string;
  pathwayId: string;
  title: string;
  reactants: string;
  conditions: string;
  products: string;
  equation: string;
  note: string;
  relatedLessonId: string;
}

export interface ReactionPathway {
  id: string;
  title: string;
  subtitle: string;
  startFormula: string;
  steps: ReactionStep[];
}

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id || null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live') {
        return segments[1] || null;
      }
    }
  } catch {
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : null;
  }

  return null;
}

export function buildYouTubeEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?rel=0&modestbranding=1`;
}

export function filterLessons(
  lessons: LessonItem[],
  category: LessonCategory,
  searchQuery: string
): LessonItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return lessons.filter((lesson) => {
    const matchesCategory = category === 'all' || lesson.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      lesson.orderLabel,
      lesson.title,
      lesson.officialChannelTitle,
      lesson.subtitle,
      lesson.unitName,
      lesson.categoryLabel,
      lesson.featuredFormula,
      ...lesson.keyTopics,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function calculateProgress(completedIds: string[], totalCount: number): {
  completedCount: number;
  totalCount: number;
  percentage: number;
} {
  if (totalCount <= 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }
  const uniqueCompleted = new Set(completedIds).size;
  const clamped = Math.min(uniqueCompleted, totalCount);
  const percentage = Math.round((clamped / totalCount) * 100);
  return {
    completedCount: clamped,
    totalCount,
    percentage,
  };
}

export function getAdjacentLessons(
  lessons: LessonItem[],
  currentId: string
): { prev: LessonItem | null; next: LessonItem | null } {
  const index = lessons.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}

export function evaluateQuizAnswers(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): {
  answeredCount: number;
  correctCount: number;
  totalCount: number;
  percentage: number;
} {
  const totalCount = questions.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const question of questions) {
    const picked = selectedAnswers[question.id];
    if (typeof picked === 'number') {
      answeredCount += 1;
      if (picked === question.correctIndex) {
        correctCount += 1;
      }
    }
  }

  return {
    answeredCount,
    correctCount,
    totalCount,
    percentage: totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0,
  };
}
