export type Gender = 'male' | 'female' | 'other';

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export interface Entry {
  id: string;
  date: string;
  description: string;
  specialist: string;
  type: 'HealthCheck' | 'Hospital';
}

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: Gender;
  occupation: string;
  entries: Entry[];
}

export type PatientWithoutSsn = Omit<Patient, 'ssn'>;
