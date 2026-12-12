import type { Diagnosis, Patient } from './types.ts';

export const diagnoses: Diagnosis[] = [
  { code: 'A00', name: 'Cholera' },
  { code: 'A01', name: 'Typhoid fever' },
  { code: 'B01', name: 'Varicella' },
  { code: 'B02', name: 'Measles' },
  { code: 'B15', name: 'Hepatitis A' },
  { code: 'B18', name: 'Chronic viral hepatitis' },
  { code: 'B20', name: 'Human immunodeficiency virus disease' },
  { code: 'E11', name: 'Type 2 diabetes mellitus' },
  { code: 'I10', name: 'Essential (primary) hypertension' },
  { code: 'J06', name: 'Acute upper respiratory infection' },
  { code: 'J44', name: 'Chronic obstructive pulmonary disease' },
  { code: 'K21', name: 'Gastro-oesophageal reflux disease' },
  { code: 'M54', name: 'Low back pain' },
  { code: 'R51', name: 'Headache' },
];

export const patients: Patient[] = [
  {
    id: '1',
    name: 'John McClane',
    dateOfBirth: '1986-07-09',
    ssn: '090786-122X',
    gender: 'male',
    occupation: 'New york city cop',
    entries: [
      {
        id: '1',
        date: '2020-01-20',
        description: 'Thumb has healed',
        specialist: 'Dr. Who',
        type: 'Hospital',
      },
    ],
  },
  {
    id: '2',
    name: 'Martin Riggs',
    dateOfBirth: '1975-03-14',
    ssn: '031475-556X',
    gender: 'male',
    occupation: 'Bomb squad officer',
    entries: [
      {
        id: '2',
        date: '2021-04-05',
        description: 'Explosion trauma, shrapnel removed',
        specialist: 'Dr. Strange',
        type: 'Hospital',
      },
    ],
  },
  {
    id: '3',
    name: 'Ada Lovelace',
    dateOfBirth: '1815-12-10',
    ssn: '121015-001X',
    gender: 'female',
    occupation: 'Mathematician',
    entries: [],
  },
];
