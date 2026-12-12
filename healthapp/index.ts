import express from 'express';
import type { Request, Response } from 'express';

import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';
import { calculator, type Operation } from './calculator.ts';

const app = express();

app.use(express.json());

const PORT = Number(process.env.PORT ?? 3000);
const ALT_PORT = 3003;

const asNumber = (value: unknown): number | undefined => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
};

const isOperation = (value: unknown): value is Operation =>
  value === 'multiply' || value === 'add' || value === 'divide';

app.get('/hello', (_req: Request, res: Response) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req: Request, res: Response) => {
  const height = asNumber(req.query.height);
  const weight = asNumber(req.query.weight);

  if (height === undefined || weight === undefined) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  res.json({ weight, height, bmi: calculateBmi(height, weight) });
});

app.post('/calculate', (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { value1, value2, op } = req.body;

  const first = asNumber(value1);
  const second = asNumber(value2);

  if (first === undefined || second === undefined || !isOperation(op)) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  try {
    res.json({ result: calculator(first, second, op) });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'unknown error';

    res.status(400).json({ error: message });
  }
});

app.post('/exercises', (req: Request, res: Response) => {
  const body = req.body as {
    daily_exercises?: unknown;
    target?: unknown;
  };

  if (body.daily_exercises === undefined || body.target === undefined) {
    res.status(400).json({ error: 'parameters missing' });

    return;
  }

  const target = asNumber(body.target);
  const dailyExercises = Array.isArray(body.daily_exercises)
    ? body.daily_exercises.map((value) => asNumber(value))
    : undefined;

  if (
    target === undefined ||
    dailyExercises === undefined ||
    dailyExercises.includes(undefined)
  ) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  res.json(calculateExercises(dailyExercises as number[], target));
});

app.listen(PORT, () => {
  console.log(`healthapp listening on ${PORT}`);
});

if (PORT !== ALT_PORT) {
  app.listen(ALT_PORT, () => {
    console.log(`healthapp listening on ${ALT_PORT}`);
  });
}
