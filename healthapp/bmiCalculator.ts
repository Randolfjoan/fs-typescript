export const calculateBmi = (height: number, weight: number): string => {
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

if (process.argv[1] === import.meta.filename) {
  const args = process.argv.slice(2);

  // Exercise 1: hard-coded parameters. Exercise 3: parameters from the command line.
  let height = 180;
  let weight = 74;

  if (args.length > 0) {
    if (args.length !== 2) {
      console.error('Usage: npm run calculateBmi <height in cm> <weight in kg>');
      process.exit(1);
    }

    const parsed = args.map(Number);

    if (parsed.some((value) => isNaN(value))) {
      console.error('Height and weight must be numbers');
      process.exit(1);
    }

    [height, weight] = parsed;
  }

  console.log(calculateBmi(height, weight));
}
