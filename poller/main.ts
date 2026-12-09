import express, { type Express, type Request, type Response } from 'express';
import ImapFlowRouter from './routes/email.ts';
import cors from 'cors';

const app: Express = express();
const port = 8080;

app.use(cors())

app.use('/imapflow', ImapFlowRouter);
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});