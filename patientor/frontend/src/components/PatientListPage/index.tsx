import { useState } from "react";
import {
  Box,
  Table,
  TableContainer,
  Paper,
  Button,
  TableHead,
  Typography,
  TableCell,
  TableRow,
  TableBody,
} from '@mui/material';
import { Link } from 'react-router-dom';

import { PatientFormValues, Patient } from "../../types";
import AddPatientModal from "../AddPatientModal";
import HealthRatingBar from "../HealthRatingBar";
import patientService from "../../services/patients";
import { getErrorMessage } from "../../utils/error";

interface Props {
  patients: Patient[];
  setPatients: React.Dispatch<React.SetStateAction<Patient[]>>;
  isLoading: boolean;
}

const PatientListPage = ({ patients, setPatients, isLoading }: Props) => {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  const openModal = (): void => setModalOpen(true);

  const closeModal = (): void => {
    setModalOpen(false);
    setError(undefined);
  };

  const submitNewPatient = async (values: PatientFormValues) => {
    setError(undefined);
    try {
      const patient = await patientService.create(values);
      setPatients((prev) => prev.concat(patient));
      setModalOpen(false);
    } catch (e: unknown) {
      setError(getErrorMessage(e, "Failed to create patient"));
    }
  };

  return (
    <div>
      <Box sx={{ mb: 2 }}>
        <Typography align="center" variant="h6" component="h2">
          Patient list
        </Typography>
      </Box>
      {isLoading ? (
        <Typography role="status" align="center" sx={{ my: 3 }}>
          Loading patients...
        </Typography>
      ) : patients.length === 0 ? (
        <Typography role="status" align="center" sx={{ my: 3 }}>
          No patients found.
        </Typography>
      ) : (
        <TableContainer component={Paper} sx={{ marginBottom: "1em", overflowX: "auto" }}>
          <Table aria-label="Patients">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Occupation</TableCell>
                <TableCell>Health Rating</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.values(patients).map((patient: Patient) => (
                <TableRow key={patient.id}>
                  <TableCell>
                    <Link to={`/patients/${patient.id}`}>{patient.name}</Link>
                  </TableCell>
                  <TableCell>{patient.gender}</TableCell>
                  <TableCell>{patient.occupation}</TableCell>
                  <TableCell>
                    <HealthRatingBar showText={false} rating={1} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <AddPatientModal
        modalOpen={modalOpen}
        onSubmit={submitNewPatient}
        error={error}
        onClose={closeModal}
      />
      <Button variant="contained" onClick={() => openModal()}>
        Add New Patient
      </Button>
    </div>
  );
};

export default PatientListPage;
