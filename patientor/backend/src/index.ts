import cors from 'cors';
import express from 'express';
import { randomUUID } from 'node:crypto';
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

const BaseEntrySchema = z.object({
  description: z.string().trim().min(1),
  date: z.string().trim().min(1),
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
      start: z.string().trim().min(1),
      end: z.string().trim().min(1),
    })
    .optional(),
});

const HospitalEntrySchema = BaseEntrySchema.extend({
  type: z.literal('Hospital'),
  discharge: z.object({
    date: z.string().trim().min(1),
    criteria: z.string().trim().min(1),
  }),
});

const NewEntrySchema = z.discriminatedUnion('type', [
  HealthCheckEntrySchema,
  OccupationalHealthcareEntrySchema,
  HospitalEntrySchema,
]);

app.get('/api/ping', (_req: Request, res: Response) => {
  res.send('pong');
});

app.get('/api/diagnoses', (_req: Request, res: Response) => {
  res.json(diagnoses);
});

app.get('/api/patients', (_req: Request, res: Response) => {
  const withoutSensitive = patients.map(
    ({ ssn: _ssn, entries: _entries, ...rest }) => rest
  );

  res.json(withoutSensitive);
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

  const parsed = NewEntrySchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues });

    return;
  }

  const entry: Entry = { id: randomUUID(), ...parsed.data };

  patient.entries.push(entry);

  res.json(entry);
});

app.listen(PORT, () => {
  console.log(`patientor backend listening on ${PORT}`);
});
