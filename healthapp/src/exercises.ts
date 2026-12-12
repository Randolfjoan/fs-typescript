export interface ExerciseStatistics {
  periodLength: number;
  trainingDays: number;
  success: number;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const RATING_DESCRIPTIONS: Record<number, string> = {
  1: 'Bad - you are far from your goal',
  2: 'Poor - there is room for improvement',
  3: 'Fair - you made it halfway',
  4: 'Good - almost at your goal',
  5: 'Excellent - you reached your goal',
};

const ratingFor = (success: number): number => {
  if (success >= 90) {
    return 5;
  }
  if (success >= 80) {
    return 4;
  }
  if (success >= 70) {
    return 3;
  }
  if (success >= 50) {
    return 2;
  }

  return 1;
};

/**
 * Statistics for a period of daily exercises.
 *
 * `target` is the amount of exercises aimed for each day of the period.
 *
 * @param dailyExercises exercises done per day
 * @param target daily goal
 */
export const calculateExerciseStatistics = (
  dailyExercises: number[],
  target: number
): ExerciseStatistics => {
  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((value) => value > 0).length;
  const total = dailyExercises.reduce((sum, value) => sum + value, 0);
  const average = periodLength === 0 ? 0 : total / periodLength;
  const goal = target * periodLength;
  const success = goal > 0 ? Math.min(100, Math.round((total / goal) * 100)) : 0;
  const rating = ratingFor(success);

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription: RATING_DESCRIPTIONS[rating] ?? '',
    target,
    average,
  };
};
