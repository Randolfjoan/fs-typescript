import path from 'node:path';
import { parseNumbers } from './utils.ts';

export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (
  dailyExercises: number[],
  target: number
): Result => {
  if (!Number.isFinite(target) || target < 0) {
    throw new RangeError('Target must be a non-negative finite number');
  }

  if (dailyExercises.some((hours) => !Number.isFinite(hours) || hours < 0)) {
    throw new RangeError('Daily exercise hours must be non-negative finite numbers');
  }

  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((hours) => hours > 0).length;
  const total = dailyExercises.reduce((sum, hours) => sum + hours, 0);
  const average = periodLength === 0 ? 0 : total / periodLength;
  const success = average >= target;
  const ratio = target > 0 ? average / target : 1;

  let rating = 1;
  let ratingDescription = 'bad';

  if (success) {
    rating = 3;
    ratingDescription = 'target met';
  } else if (ratio >= 0.75) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const args = process.argv.slice(2);

  // Exercise 2: hard-coded values. Exercise 3: values from the command line.
  let target = 2;
  let dailyExercises = [3, 0, 2, 4.5, 0, 3, 1];

  if (args.length > 0) {
    if (args.length < 2) {
      console.error(
        'Usage: npm run calculateExercises <target> <hours> [<hours> ...]'
      );
      process.exit(1);
    }

    try {
      [target, ...dailyExercises] = parseNumbers(args);
      console.log(calculateExercises(dailyExercises, target));
    } catch (error: unknown) {
      console.error(error instanceof Error ? error.message : 'Invalid arguments');
      process.exit(1);
    }
  } else {
    console.log(calculateExercises(dailyExercises, target));
  }
}
