import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Typography
} from '@mui/material';

import { Diagnosis, Entry, EntryFormValues, Patient } from "../../types";

import patientService from "../../services/patients";
import diagnosesService from "../../services/diagnoses";
import AddEntryModal from "../AddEntryModal";
import EntryDetails from "../EntryDetails";

interface Props {
  id: string;
}

const PatientPage = ({ id }: Props) => {
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchPatient = async () => {
      const found = await patientService.getOne(id);
      setPatient(found);
      setEntries(found.entries ?? []);
    };

    const fetchDiagnoses = async () => {
      const all = await diagnosesService.getAll();
      setDiagnoses(all);
    };

    void fetchPatient();
    void fetchDiagnoses();
  }, [id]);

  const closeModal = (): void => {
    setModalOpen(false);
    setError(undefined);
  };

  const submitNewEntry = async (values: EntryFormValues) => {
    try {
      const entry = await patientService.addEntry(id, values);
      setEntries(entries.concat(entry));
      setModalOpen(false);
    } catch {
      setError("Unrecognized error while adding the entry");
    }
  };

  if (!patient) {
    return (
      <Box>
        <Typography align="center" variant="h6">
          Loading patient...
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography align="center" variant="h4">
        {patient.name}
      </Typography>

      <Typography align="center" variant="body1">
        {patient.occupation}
      </Typography>
      <Typography align="center" variant="body1">
        ssn: {patient.ssn}
      </Typography>
      {patient.dateOfBirth && (
        <Typography align="center" variant="body1">
          date of birth: {patient.dateOfBirth}
        </Typography>
      )}

      <Divider sx={{ marginY: 2 }} />

      <Typography variant="h6">Entries</Typography>

      {entries.length === 0 && (
        <Typography variant="body2" sx={{ marginBottom: 2 }}>
          No entries
        </Typography>
      )}

      {entries.map((entry: Entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}

      <AddEntryModal
        modalOpen={modalOpen}
        onSubmit={submitNewEntry}
        error={error}
        onClose={closeModal}
        diagnoses={diagnoses}
      />

      {!modalOpen && (
        <Button variant="contained" onClick={() => setModalOpen(true)}>
          Add New Entry
        </Button>
      )}
    </Box>
  );
};

export default PatientPage;
