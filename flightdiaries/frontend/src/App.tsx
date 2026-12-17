import { useEffect, useState, type SyntheticEvent } from 'react';
import axios from 'axios';
import diaryService from './services/diaryService';
import {
  visibilityValues,
  weatherValues,
  type DiaryEntry,
  type Visibility,
  type Weather,
} from './types';

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;
    if (data && typeof data === 'object' && 'error' in data) {
      const err = (data as { error: unknown }).error;
      if (typeof err === 'string') {
        return err;
      }
      if (Array.isArray(err)) {
        return err
          .map((item: unknown) => {
            if (item && typeof item === 'object' && 'message' in item) {
              const issue = item as { path?: unknown; message?: unknown };
              const path = Array.isArray(issue.path) ? issue.path.join('.') : '';
              const message = String(issue.message);
              return path ? `${path}: ${message}` : message;
            }
            return JSON.stringify(item);
          })
          .join('; ');
      }
    }
    return error.message;
  }
  return 'Unknown error';
};

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>('sunny');
  const [visibility, setVisibility] = useState<Visibility>('great');
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    diaryService
      .getAll()
      .then((entries) => setDiaries(entries))
      .catch((err: unknown) => setError(getErrorMessage(err)));
  }, []);

  const addDiary = (event: SyntheticEvent) => {
    event.preventDefault();
    const newEntry = {
      date,
      weather,
      visibility,
      comment: comment.trim() ? comment : undefined,
    };
    diaryService
      .create(newEntry)
      .then((added) => {
        setDiaries(diaries.concat(added));
        setDate('');
        setComment('');
        setError(null);
      })
      .catch((err: unknown) => setError(getErrorMessage(err)));
  };

  return (
    <div>
      <h2>Add new entry</h2>
      {error && <p>Error: {error}</p>}
      <form onSubmit={addDiary}>
        <div>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div>
          visibility
          {visibilityValues.map((v) => (
            <label key={v}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={visibility === v}
                onChange={() => setVisibility(v)}
              />
              {v}
            </label>
          ))}
        </div>
        <div>
          weather
          {weatherValues.map((w) => (
            <label key={w}>
              <input
                type="radio"
                name="weather"
                value={w}
                checked={weather === w}
                onChange={() => setWeather(w)}
              />
              {w}
            </label>
          ))}
        </div>
        <div>
          comment
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
        </div>
        <button type="submit">add</button>
      </form>
      <h2>Diary entries</h2>
      {diaries.map((entry) => (
        <div key={entry.id}>
          <p>
            {entry.date} visibility: {entry.visibility} weather: {entry.weather}
          </p>
          {entry.comment && <p>{entry.comment}</p>}
        </div>
      ))}
    </div>
  );
};

export default App;
