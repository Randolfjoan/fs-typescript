export const isNotNumber = (argument: unknown): boolean =>
  isNaN(Number(argument));

export const parseNumbers = (args: string[]): number[] => {
  const numbers: number[] = [];

  for (const arg of args) {
    if (isNotNumber(arg)) {
      throw new Error(`Not a number: ${arg}`);
    }
    numbers.push(Number(arg));
  }

  return numbers;
};
