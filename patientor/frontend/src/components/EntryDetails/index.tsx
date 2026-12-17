import { Box, Typography, Paper } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";

import {
  Diagnosis,
  Entry,
  HealthCheckEntry,
  OccupationalHealthcareEntry,
  HospitalEntry,
} from "../../types";

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};

const healthRatingLabels: Record<number, string> = {
  0: "0 - Healthy",
  1: "1 - Low Risk",
  2: "2 - High Risk",
  3: "3 - Critical Risk",
};

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const DiagnosisCodes = ({ entry, diagnoses }: Props) => {
  if (!entry.diagnosisCodes || entry.diagnosisCodes.length === 0) {
    return null;
  }

  return (
    <ul style={{ margin: "0.25em 0" }}>
      {entry.diagnosisCodes.map((code) => {
        const diagnosis = diagnoses.find((d) => d.code === code);

        return (
          <li key={code}>
            {code} {diagnosis ? diagnosis.name : ""}
          </li>
        );
      })}
    </ul>
  );
};

const HealthCheckDetails = ({
  entry,
  diagnoses,
}: {
  entry: HealthCheckEntry;
  diagnoses: Diagnosis[];
}) => (
  <Box>
    <Typography variant="subtitle1">
      <FavoriteIcon
        sx={{ verticalAlign: "middle", mr: 0.5 }}
        color={
          entry.healthCheckRating === 0
            ? "success"
            : entry.healthCheckRating === 3
            ? "error"
            : "warning"
        }
      />
      Health check
    </Typography>
    <Typography variant="body2">{entry.date} — {entry.description}</Typography>
    <Typography variant="body2">Specialist: {entry.specialist}</Typography>
    <Typography variant="body2">
      Health rating: {healthRatingLabels[entry.healthCheckRating]}
    </Typography>
    <DiagnosisCodes entry={entry} diagnoses={diagnoses} />
  </Box>
);

const OccupationalHealthcareDetails = ({
  entry,
  diagnoses,
}: {
  entry: OccupationalHealthcareEntry;
  diagnoses: Diagnosis[];
}) => (
  <Box>
    <Typography variant="subtitle1">
      <WorkIcon sx={{ verticalAlign: "middle", mr: 0.5 }} />
      Occupational healthcare — {entry.employerName}
    </Typography>
    <Typography variant="body2">{entry.date} — {entry.description}</Typography>
    <Typography variant="body2">Specialist: {entry.specialist}</Typography>
    {entry.sickLeave && (
      <Typography variant="body2">
        Sick leave: {entry.sickLeave.start} – {entry.sickLeave.end}
      </Typography>
    )}
    <DiagnosisCodes entry={entry} diagnoses={diagnoses} />
  </Box>
);

const HospitalDetails = ({
  entry,
  diagnoses,
}: {
  entry: HospitalEntry;
  diagnoses: Diagnosis[];
}) => (
  <Box>
    <Typography variant="subtitle1">
      <LocalHospitalIcon sx={{ verticalAlign: "middle", mr: 0.5 }} />
      Hospital
    </Typography>
    <Typography variant="body2">{entry.date} — {entry.description}</Typography>
    <Typography variant="body2">Specialist: {entry.specialist}</Typography>
    <Typography variant="body2">
      Discharge: {entry.discharge.date} — {entry.discharge.criteria}
    </Typography>
    <DiagnosisCodes entry={entry} diagnoses={diagnoses} />
  </Box>
);

const EntryDetails = ({ entry, diagnoses }: Props) => {
  switch (entry.type) {
    case "HealthCheck":
      return (
        <Paper elevation={1} sx={{ p: 2, mb: 1 }}>
          <HealthCheckDetails entry={entry} diagnoses={diagnoses} />
        </Paper>
      );
    case "OccupationalHealthcare":
      return (
        <Paper elevation={1} sx={{ p: 2, mb: 1 }}>
          <OccupationalHealthcareDetails entry={entry} diagnoses={diagnoses} />
        </Paper>
      );
    case "Hospital":
      return (
        <Paper elevation={1} sx={{ p: 2, mb: 1 }}>
          <HospitalDetails entry={entry} diagnoses={diagnoses} />
        </Paper>
      );
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
