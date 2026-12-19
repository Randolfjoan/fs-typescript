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
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>('sunny');
  const [visibility, setVisibility] = useState<Visibility>('great');
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    diaryService
      .getAll()
      .then((entries) => {
        if (!cancelled) {
          setDiaries(entries);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const addDiary = (event: SyntheticEvent) => {
    event.preventDefault();
    if (!date.trim()) {
      setError('Date is required (YYYY-MM-DD).');
      return;
    }

    const trimmedComment = comment.trim();
    const newEntry = {
      date,
      weather,
      visibility,
      ...(trimmedComment ? { comment: trimmedComment } : {}),
    };

    setIsSubmitting(true);
    setError(null);
    diaryService
      .create(newEntry)
      .then((added) => {
        setDiaries((prev) => prev.concat(added));
        setDate('');
        setComment('');
      })
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setIsSubmitting(false));
  };

  return (
    <main className="container">
      <header className="page-header">
        <h1>Ilari&apos;s flight diaries</h1>
      </header>

      <section className="card" aria-labelledby="add-entry-heading">
        <h2 id="add-entry-heading">Add new entry</h2>
        {error && (
          <p className="alert-error" role="alert">
            Error: {error}
          </p>
        )}
        <form className="diary-form" onSubmit={addDiary}>
          <div className="form-field">
            <label htmlFor="diary-date">Date</label>
            <input
              id="diary-date"
              type="date"
              required
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          <fieldset>
            <legend>Visibility</legend>
            <div className="radio-group">
              {visibilityValues.map((v) => (
                <label className="radio-option" key={v}>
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
          </fieldset>

          <fieldset>
            <legend>Weather</legend>
            <div className="radio-group">
              {weatherValues.map((w) => (
                <label className="radio-option" key={w}>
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
          </fieldset>

          <div className="form-field">
            <label htmlFor="diary-comment">Comment</label>
            <input
              id="diary-comment"
              type="text"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Optional flight notes"
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'add'}
          </button>
        </form>
      </section>

      <section aria-labelledby="entries-heading">
        <h2 id="entries-heading">Diary entries</h2>
        {isLoading && (
          <p className="status-message" role="status">
            Loading diary entries...
          </p>
        )}
        {!isLoading && diaries.length === 0 && (
          <p className="status-message" role="status">
            No diary entries yet.
          </p>
        )}
        <div className="entries-list">
          {diaries.map((entry) => (
            <article className="entry-card" key={entry.id}>
              <h3 className="entry-date">{entry.date}</h3>
              <p className="entry-meta">
                visibility: {entry.visibility} | weather: {entry.weather}
              </p>
              {entry.comment && <p className="entry-meta">{entry.comment}</p>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default App;
