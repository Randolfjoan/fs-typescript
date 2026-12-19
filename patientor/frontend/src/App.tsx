import { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter as Router, Route, Link, Routes, useParams } from "react-router-dom";
import { Alert, Box, Button, Container, CssBaseline, Divider, Typography } from '@mui/material';

import { apiBaseUrl } from "./constants";
import { Patient } from "./types";

import patientService from "./services/patients";
import PatientListPage from "./components/PatientListPage";
import PatientPage from "./components/PatientPage";
import { getErrorMessage } from "./utils/error";

const PatientDetail = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return null;
  }

  return <PatientPage id={id} />;
};

const App = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    void axios.get<void>(`${apiBaseUrl}/ping`).catch(() => undefined);

    const fetchPatientList = async () => {
      try {
        const fetchedPatients = await patientService.getAll();
        if (!cancelled) {
          setPatients(fetchedPatients);
          setLoadError(undefined);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setLoadError(getErrorMessage(e, "Failed to load patients"));
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };
    void fetchPatientList();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="App">
      <CssBaseline />
      <Router>
        <Container maxWidth="md">
          <Box component="header" sx={{ mb: 2 }}>
            <Typography variant="h3" component="h1" sx={{ marginBottom: "0.5em" }}>
              Patientor
            </Typography>
            <Button component={Link} to="/" variant="contained" color="primary">
              Home
            </Button>
          </Box>
          <Divider sx={{ marginY: 2 }} />
          <Box component="main">
            {loadError && (
              <Alert severity="error" role="alert" sx={{ mb: 2 }}>
                {loadError}
              </Alert>
            )}
            <Routes>
              <Route
                path="/"
                element={
                  <PatientListPage
                    patients={patients}
                    setPatients={setPatients}
                    isLoading={isLoading}
                  />
                }
              />
              <Route path="/patients/:id" element={<PatientDetail />} />
            </Routes>
          </Box>
        </Container>
      </Router>
    </div>
  );
};

export default App;
