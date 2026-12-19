import express from 'express';
import cors from 'cors';
import diaryRouter from './routes/diaries.ts';
import { errorMiddleware, securityHeaders, unknownEndpoint } from './middleware.ts';

const app = express();
app.disable('x-powered-by');
app.use(securityHeaders);
app.use(cors());
app.use(express.json({ limit: '10kb' }));

const PORT = Number(process.env.PORT ?? 3000);

app.get('/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.use('/api/diaries', diaryRouter);
app.use(unknownEndpoint);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});