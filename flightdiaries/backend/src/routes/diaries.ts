import express, { type Request, type Response } from 'express';
import diaryService from '../services/diaryService.ts';
import { type DiaryEntry, type NewDiaryEntry } from '../types.ts';
import { newDiaryParser } from '../middleware.ts';

const router = express.Router();

router.get('/', (_req, res: Response<DiaryEntry[]>) => {
  const data = diaryService.getEntries();
  res.json(data);
});

router.get('/:id', (req, res) => {
  const rawId = req.params.id;
  if (!/^\d+$/.test(rawId)) {
    res.status(400).json({ error: 'Invalid diary id' });
    return;
  }

  const id = Number(rawId);
  const diary = diaryService.findById(id);

  if (diary) {
    res.json(diary);
  } else {
    res.status(404).json({ error: 'Diary entry not found' });
  }
});

router.post('/', newDiaryParser, (req: Request<unknown, unknown, NewDiaryEntry>, res: Response<DiaryEntry>) => {
  const addedEntry = diaryService.addDiary(req.body);
  res.status(201).json(addedEntry);
});

export default router;