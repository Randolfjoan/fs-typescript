import { useState, SyntheticEvent } from "react";
import {
  TextField,
  Button,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  FormControl,
} from '@mui/material';

import {
  Diagnosis,
  EntryFormValues,
  EntryType,
  HealthCheckRating,
} from "../../types";

interface Props {
  onCancel: () => void;
  onSubmit: (values: EntryFormValues) => void;
  diagnoses: Diagnosis[];
}

const ratingOptions = [
  { value: HealthCheckRating.Healthy, label: "0 — Healthy" },
  { value: HealthCheckRating.LowRisk, label: "1 — Low Risk" },
  { value: HealthCheckRating.HighRisk, label: "2 — High Risk" },
  { value: HealthCheckRating.CriticalRisk, label: "3 — Critical Risk" },
];

const entryTypes: EntryType[] = [
  "HealthCheck",
  "OccupationalHealthcare",
  "Hospital",
];

const typeLabels: Record<EntryType, string> = {
  HealthCheck: "Health Check",
  OccupationalHealthcare: "Occupational Healthcare",
  Hospital: "Hospital",
};

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

const AddEntryForm = ({ onCancel, onSubmit, diagnoses }: Props) => {
  const [entryType, setEntryType] = useState<EntryType>("HealthCheck");
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(
    HealthCheckRating.Healthy
  );
  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');
  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');

  const onTypeChange = (event: SelectChangeEvent<string>) => {
    event.preventDefault();
    const value = event.target.value;
    if (entryTypes.includes(value as EntryType)) {
      setEntryType(value as EntryType);
    }
  };

  const onDiagnosisCodesChange = (event: SelectChangeEvent<string[]>) => {
    event.preventDefault();
    const value = event.target.value;
    setDiagnosisCodes(typeof value === "string" ? value.split(",") : value);
  };

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    const base = {
      date,
      description,
      specialist,
      ...(diagnosisCodes.length > 0 ? { diagnosisCodes } : {}),
    };

    switch (entryType) {
      case "HealthCheck":
        onSubmit({
          ...base,
          type: "HealthCheck",
          healthCheckRating,
        });
        break;
      case "OccupationalHealthcare":
        onSubmit({
          ...base,
          type: "OccupationalHealthcare",
          employerName,
          ...(sickLeaveStart && sickLeaveEnd
            ? { sickLeave: { start: sickLeaveStart, end: sickLeaveEnd } }
            : {}),
        });
        break;
      case "Hospital":
        onSubmit({
          ...base,
          type: "Hospital",
          discharge: { date: dischargeDate, criteria: dischargeCriteria },
        });
        break;
      default:
        assertNever(entryType);
    }
  };

  return (
    <div>
      <form onSubmit={addEntry}>
        <FormControl fullWidth sx={{ marginBottom: 2 }}>
          <InputLabel id="entry-type-label">Entry type</InputLabel>
          <Select
            labelId="entry-type-label"
            label="Entry type"
            value={entryType}
            onChange={onTypeChange}
          >
            {entryTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {typeLabels[type]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label="Date"
          type="date"
          fullWidth
          sx={{ marginBottom: 2 }}
          slotProps={{ inputLabel: { shrink: true } }}
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          sx={{ marginBottom: 2 }}
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
        <TextField
          label="Specialist"
          fullWidth
          sx={{ marginBottom: 2 }}
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
        />

        {entryType === "HealthCheck" && (
          <FormControl fullWidth sx={{ marginBottom: 2 }}>
            <InputLabel id="health-rating-label">Health rating</InputLabel>
            <Select
              labelId="health-rating-label"
              label="Health rating"
              value={String(healthCheckRating)}
              onChange={({ target }) =>
                setHealthCheckRating(Number(target.value) as HealthCheckRating)
              }
            >
              {ratingOptions.map((option) => (
                <MenuItem key={option.value} value={String(option.value)}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {entryType === "OccupationalHealthcare" && (
          <>
            <TextField
              label="Employer"
              fullWidth
              sx={{ marginBottom: 2 }}
              value={employerName}
              onChange={({ target }) => setEmployerName(target.value)}
            />
            <TextField
              label="Sick leave start"
              type="date"
              fullWidth
              sx={{ marginBottom: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveStart}
              onChange={({ target }) => setSickLeaveStart(target.value)}
            />
            <TextField
              label="Sick leave end"
              type="date"
              fullWidth
              sx={{ marginBottom: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveEnd}
              onChange={({ target }) => setSickLeaveEnd(target.value)}
            />
          </>
        )}

        {entryType === "Hospital" && (
          <>
            <TextField
              label="Discharge date"
              type="date"
              fullWidth
              sx={{ marginBottom: 2 }}
              slotProps={{ inputLabel: { shrink: true } }}
              value={dischargeDate}
              onChange={({ target }) => setDischargeDate(target.value)}
            />
            <TextField
              label="Discharge criteria"
              fullWidth
              sx={{ marginBottom: 2 }}
              value={dischargeCriteria}
              onChange={({ target }) => setDischargeCriteria(target.value)}
            />
          </>
        )}

        <FormControl fullWidth sx={{ marginBottom: 2 }}>
          <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
          <Select
            labelId="diagnosis-codes-label"
            label="Diagnosis codes"
            multiple
            value={diagnosisCodes}
            onChange={onDiagnosisCodesChange}
            renderValue={(selected) => selected.join(', ')}
          >
            {diagnoses.map((diagnosis) => (
              <MenuItem key={diagnosis.code} value={diagnosis.code}>
                {diagnosis.code} — {diagnosis.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Grid container justifyContent="space-between" sx={{ marginTop: 2 }}>
          <Grid size="auto">
            <Button
              color="secondary"
              variant="contained"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </Grid>
          <Grid size="auto">
            <Button
              type="submit"
              variant="contained"
            >
              Add
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export default AddEntryForm;
