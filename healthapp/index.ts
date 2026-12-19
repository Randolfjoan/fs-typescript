import express from 'express';
import type { NextFunction, Request, Response } from 'express';

import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';
import { calculator, type Operation } from './calculator.ts';
import { asFiniteNumber, isRecord } from './utils.ts';

const app = express();
app.disable('x-powered-by');
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});
app.use(express.json({ limit: '10kb' }));

const PORT = Number(process.env.PORT ?? 3000);
const ALT_PORT = 3003;

const isOperation = (value: unknown): value is Operation =>
  value === 'multiply' || value === 'add' || value === 'divide';

app.get('/hello', (_req: Request, res: Response) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req: Request, res: Response) => {
  const height = asFiniteNumber(req.query.height);
  const weight = asFiniteNumber(req.query.weight);

  if (height === undefined || weight === undefined || height <= 0 || weight <= 0) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  res.json({ weight, height, bmi: calculateBmi(height, weight) });
});

app.post('/calculate', (req: Request, res: Response) => {
  if (!isRecord(req.body)) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  const first = asFiniteNumber(req.body.value1);
  const second = asFiniteNumber(req.body.value2);
  const op = req.body.op;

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
  if (
    !isRecord(req.body) ||
    req.body.daily_exercises === undefined ||
    req.body.target === undefined
  ) {
    res.status(400).json({ error: 'parameters missing' });

    return;
  }

  const target = asFiniteNumber(req.body.target);
  const rawDailyExercises = req.body.daily_exercises;

  if (
    target === undefined ||
    target < 0 ||
    !Array.isArray(rawDailyExercises) ||
    rawDailyExercises.length === 0
  ) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  const dailyExercises: number[] = [];
  for (const item of rawDailyExercises) {
    const parsed = asFiniteNumber(item);
    if (parsed === undefined || parsed < 0) {
      res.status(400).json({ error: 'malformatted parameters' });

      return;
    }
    dailyExercises.push(parsed);
  }

  res.json(calculateExercises(dailyExercises, target));
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'unknown endpoint' });
});

app.use((error: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ error: 'malformatted parameters' });

    return;
  }

  next(error);
});

app.listen(PORT, () => {
  console.log(`healthapp listening on ${PORT}`);
});

if (PORT !== ALT_PORT) {
  app.listen(ALT_PORT, () => {
    console.log(`healthapp listening on ${ALT_PORT}`);
  });
}
