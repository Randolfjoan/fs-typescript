import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';

import { Entry, EntryFormValues, Patient } from "../../types";

import patientService from "../../services/patients";
import AddEntryModal from "../AddEntryModal";

interface Props {
  id: string;
}

const PatientPage = ({ id }: Props) => {
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchPatient = async () => {
      const found = await patientService.getOne(id);
      setPatient(found);
      setEntries(found.entries ?? []);
    };

    void fetchPatient();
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
    } catch (e: unknown) {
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
        {patient.ssn}
      </Typography>

      <Divider sx={{ marginY: 2 }} />

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Specialist</TableCell>
              <TableCell>Type</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {entries.map((entry: Entry) => (
              <TableRow key={entry.id}>
                <TableCell>{entry.date}</TableCell>
                <TableCell>{entry.description}</TableCell>
                <TableCell>{entry.specialist}</TableCell>
                <TableCell>{entry.type}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <AddEntryModal
        modalOpen={modalOpen}
        onSubmit={submitNewEntry}
        error={error}
        onClose={closeModal}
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
