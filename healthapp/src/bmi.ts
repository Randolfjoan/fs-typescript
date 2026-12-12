export interface BmiResponse {
  weight: number;
  height: number;
  bmi: string;
}

/**
 * Body mass index.
 *
 * @param weight kilograms
 * @param height centimeters
 * @returns the BMI rounded to two decimals, as a string
 */
export const calculateBmi = (weight: number, height: number): string => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  return bmi.toFixed(2);
};

export const bmiResponse = (weight: number, height: number): BmiResponse => ({
  weight,
  height,
  bmi: calculateBmi(weight, height),
});
