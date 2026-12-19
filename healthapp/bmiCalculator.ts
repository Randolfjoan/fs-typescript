import path from 'node:path';
import { parseNumbers } from './utils.ts';

export const calculateBmi = (height: number, weight: number): string => {
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) {
    throw new RangeError('Height and weight must be positive finite numbers');
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  if (bmi < 18.5) {
    return 'Underweight';
  }

  if (bmi < 25) {
    return 'Normal range';
  }

  if (bmi < 30) {
    return 'Overweight';
  }

  return 'Obese';
};

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const args = process.argv.slice(2);

  // Exercise 1: hard-coded parameters. Exercise 3: parameters from the command line.
  let height = 180;
  let weight = 74;

  if (args.length > 0) {
    if (args.length !== 2) {
      console.error('Usage: npm run calculateBmi <height in cm> <weight in kg>');
      process.exit(1);
    }

    try {
      [height, weight] = parseNumbers(args);
      console.log(calculateBmi(height, weight));
    } catch (error: unknown) {
      console.error(error instanceof Error ? error.message : 'Invalid arguments');
      process.exit(1);
    }
  } else {
    console.log(calculateBmi(height, weight));
  }
}
