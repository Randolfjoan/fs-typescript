import cors from 'cors';
import express from 'express';
import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

import { z } from 'zod';

import { diagnoses, patients } from './data.ts';
import type { Entry, NonSensitivePatient, Patient } from './types.ts';

const app = express();
app.disable('x-powered-by');
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});
app.use(cors());
app.use(express.json({ limit: '50kb' }));

const PORT = Number(process.env.PORT ?? 3001);

const NewPatientSchema = z.object({
  name: z.string().trim().min(1),
  dateOfBirth: z.iso.date(),
  ssn: z.string().trim().min(1),
  gender: z.enum(['male', 'female', 'other']),
  occupation: z.string().trim().min(1),
});

const BaseEntrySchema = z.object({
  description: z.string().trim().min(1),
  date: z.iso.date(),
  specialist: z.string().trim().min(1),
  diagnosisCodes: z.array(z.string().trim().min(1)).optional(),
});

const HealthCheckEntrySchema = BaseEntrySchema.extend({
  type: z.literal('HealthCheck'),
  healthCheckRating: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
  ]),
});

const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
  type: z.literal('OccupationalHealthcare'),
  employerName: z.string().trim().min(1),
  sickLeave: z
    .object({
      start: z.iso.date(),
      end: z.iso.date(),
    })
    .refine((leave) => leave.start <= leave.end, {
      message: 'Sick leave start date must be on or before end date',
    })
    .optional(),
});

const HospitalEntrySchema = BaseEntrySchema.extend({
  type: z.literal('Hospital'),
  discharge: z.object({
    date: z.iso.date(),
    criteria: z.string().trim().min(1),
  }),
});

const NewEntrySchema = z.discriminatedUnion('type', [
  HealthCheckEntrySchema,
  OccupationalHealthcareEntrySchema,
  HospitalEntrySchema,
]);

const toNonSensitivePatient = ({
  ssn: _ssn,
  entries: _entries,
  ...rest
}: Patient): NonSensitivePatient => rest;

app.get('/api/ping', (_req: Request, res: Response) => {
  res.send('pong');
});

app.get('/api/diagnoses', (_req: Request, res: Response) => {
  res.json(diagnoses);
});

app.get('/api/patients', (_req: Request, res: Response<NonSensitivePatient[]>) => {
  res.json(patients.map(toNonSensitivePatient));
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
    id: randomUUID(),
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

  const parsed = NewEntrySchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });

    return;
  }

  const entry: Entry = { id: randomUUID(), ...parsed.data };

  patient.entries.push(entry);

  res.json(entry);
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'unknown endpoint' });
});

app.use((error: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ error: 'malformatted JSON payload' });

    return;
  }

  next(error);
});

app.listen(PORT, () => {
  console.log(`patientor backend listening on ${PORT}`);
});
