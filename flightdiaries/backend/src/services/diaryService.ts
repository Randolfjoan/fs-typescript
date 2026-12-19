import diaryEntries from '../../data/entries.ts';
import type { DiaryEntry, NonSensitiveDiaryEntry, NewDiaryEntry } from '../types.ts';

const diaries = diaryEntries;

const getEntries = (): DiaryEntry[]  => {
  return diaries;
};

const getNonSensitiveEntries = (): NonSensitiveDiaryEntry[] => {  
  return diaries.map(({ id, date, weather, visibility }) => ({    
    id,    
    date,
    weather,
    visibility,
  }));
};

const findById = (id: number): DiaryEntry | undefined => {  
  const entry = diaries.find(d => d.id === id);  
  return entry;
};

const addDiary = (entry: NewDiaryEntry): DiaryEntry => {
  const nextId = diaries.length > 0 ? Math.max(...diaries.map(d => d.id)) + 1 : 1;
  const newDiaryEntry: DiaryEntry = {
    id: nextId,
    date: entry.date,
    weather: entry.weather,
    visibility: entry.visibility,
    ...(entry.comment ? { comment: entry.comment } : {}),
  };

  diaries.push(newDiaryEntry);
  return newDiaryEntry;
};

export default {
  getEntries,
  getNonSensitiveEntries,
  addDiary,
  findById
};