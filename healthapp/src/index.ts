import express from 'express';
import type { Request, Response } from 'express';

import { bmiResponse } from './bmi.ts';
import { calculateExerciseStatistics } from './exercises.ts';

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

  res.json(bmiResponse(weight, height));
});

app.post('/exercises', (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const rawExercises = body.daily_exercises;
  const rawTarget = body.target;

  if (rawExercises === undefined || rawTarget === undefined) {
    res.status(400).json({ error: 'parameters missing' });

    return;
  }

  const target = asNumber(rawTarget);
  const dailyExercises = Array.isArray(rawExercises)
    ? rawExercises.map((value) => asNumber(value))
    : undefined;

  if (target === undefined || dailyExercises === undefined || dailyExercises.includes(undefined)) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  res.json(calculateExerciseStatistics(dailyExercises as number[], target));
});

app.listen(PORT, () => {
  console.log(`healthapp listening on ${PORT}`);
});

if (PORT !== ALT_PORT) {
  app.listen(ALT_PORT, () => {
    console.log(`healthapp listening on ${ALT_PORT}`);
  });
}
