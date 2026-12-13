import cors from 'cors';
import express from 'express';
import type { Request, Response } from 'express';

import { z } from 'zod';

import { diagnoses, patients } from './data.ts';
import type { Entry, Patient } from './types.ts';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3001;

const NewPatientSchema = z.object({
  name: z.string().trim().min(1),
  dateOfBirth: z.string().trim().min(1),
  ssn: z.string().trim().min(1),
  gender: z.enum(['male', 'female', 'other']),
  occupation: z.string().trim().min(1),
});

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== '';

app.get('/api/ping', (_req: Request, res: Response) => {
  res.send('pong');
});

app.get('/api/diagnoses', (_req: Request, res: Response) => {
  res.json(diagnoses);
});

app.get('/api/patients', (_req: Request, res: Response) => {
  const withoutSsn = patients.map(({ ssn: _ssn, ...rest }) => rest);

  res.json(withoutSsn);
});

app.get('/api/patients/:id', (req: Request, res: Response) => {
  const patient = patients.find((p) => p.id === req.params.id);

  if (!patient) {
    res.status(404).json({ error: 'patient not found' });

    return;
  }

  res.json(patient);
});

app.post('/api/patients', (req: Request, res: Response) => {
  const parsed = NewPatientSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });

    return;
  }

  const { name, dateOfBirth, ssn, gender, occupation } = parsed.data;

  const patient: Patient = {
    id: String(patients.length + 1),
    name,
    dateOfBirth,
    ssn,
    gender,
    occupation,
    entries: [],
  };

  patients.push(patient);

  res.json(patient);
});

app.post('/api/patients/:id/entries', (req: Request, res: Response) => {
  const patient = patients.find((p) => p.id === req.params.id);

  if (!patient) {
    res.status(404).json({ error: 'patient not found' });

    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  const { date, description, specialist, type } = body;

  if (
    !isNonEmptyString(date) ||
    !isNonEmptyString(description) ||
    !isNonEmptyString(specialist) ||
    (type !== 'HealthCheck' && type !== 'Hospital')
  ) {
    res.status(400).json({ error: 'invalid or missing entry data' });

    return;
  }

  const entry: Entry = {
    id: String(patient.entries.length + 1),
    date,
    description,
    specialist,
    type,
  };

  patient.entries.push(entry);

  res.json(entry);
});

app.listen(PORT, () => {
  console.log(`patientor backend listening on ${PORT}`);
});
