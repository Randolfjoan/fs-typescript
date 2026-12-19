import { useEffect, useState } from "react";
import {
  Alert,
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
import { getErrorMessage } from "../../utils/error";

interface Props {
  id: string;
}

const PatientPage = ({ id }: Props) => {
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string>();
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  const isLoading = loadedId !== id;

  useEffect(() => {
    let cancelled = false;

    const fetchPatient = async () => {
      try {
        const found = await patientService.getOne(id);
        if (!cancelled) {
          setPatient(found);
          setEntries(found.entries ?? []);
          setLoadError(undefined);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setPatient(undefined);
          setLoadError(getErrorMessage(e, "Failed to load patient"));
        }
      } finally {
        if (!cancelled) {
          setLoadedId(id);
        }
      }
    };

    const fetchDiagnoses = async () => {
      try {
        const all = await diagnosesService.getAll();
        if (!cancelled) {
          setDiagnoses(all);
        }
      } catch {
        // Diagnoses list is supplementary; entry codes still render if fetch fails.
      }
    };

    void fetchPatient();
    void fetchDiagnoses();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const closeModal = (): void => {
    setModalOpen(false);
    setError(undefined);
  };

  const submitNewEntry = async (values: EntryFormValues) => {
    setError(undefined);
    try {
      const entry = await patientService.addEntry(id, values);
      setEntries((prev) => prev.concat(entry));
      setModalOpen(false);
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Unrecognized error while adding the entry"));
    }
  };

  if (isLoading) {
    return (
      <Box>
        <Typography role="status" align="center" variant="h6">
          Loading patient...
        </Typography>
      </Box>
    );
  }

  if (loadError || !patient) {
    return (
      <Alert severity="error" role="alert">
        {loadError ?? "Patient not found"}
      </Alert>
    );
  }

  return (
    <Box>
      <Typography align="center" variant="h4" component="h2">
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

      <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
        Entries
      </Typography>

      {entries.length === 0 && (
        <Typography role="status" variant="body2" sx={{ marginBottom: 2 }}>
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
        <Button variant="contained" onClick={() => setModalOpen(true)} sx={{ mt: 1 }}>
          Add New Entry
        </Button>
      )}
    </Box>
  );
};

export default PatientPage;
