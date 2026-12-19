export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const asFiniteNumber = (value: unknown): number | undefined => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
};

export const isNotNumber = (argument: unknown): boolean =>
  asFiniteNumber(argument) === undefined;

export const parseNumbers = (args: string[]): number[] => {
  const numbers: number[] = [];

  for (const arg of args) {
    const parsed = asFiniteNumber(arg);
    if (parsed === undefined) {
      throw new Error(`Not a number: ${arg}`);
    }
    numbers.push(parsed);
  }

  return numbers;
};
