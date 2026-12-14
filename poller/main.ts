import express, { type Express, type Request, type Response } from 'express';
import ImapFlowRouter from './routes/email.ts';
import cors from 'cors';
import { db } from './src/prisma/db.ts';
import redisClient from './lib/Redis.ts';

const app: Express = express();
const port = 8080;

app.use(cors())

app.use('/imapflow', ImapFlowRouter);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/messages', async (req: Request, res: Response) => {
  try {
    const messages = await db.orm.public.messages.all();

    return res.status(200).json({ messages });
  } catch (error) {
    console.log('error in getting messages: ', error);
    return res.status(500).json({ error });
  }
})

app.get('/jobs', async (req: Request, res: Response) => {
  try {
    const jobs = await db.orm.public.jobsListings.all();

    return res.status(200).json({ jobs });
  } catch (error) {
    console.log('error in getting jobs: ', error);
    return res.status(500).json({ error });
  }
})

app.get('/products', async (req: Request, res: Response) => {
  try {
    const products = await db.orm.public.products.all();

    return res.status(200).json({ products });
  } catch (error) {
    console.log('error in getting products: ', error);
    return res.status(500).json({ error });
  }
})

app.get('/set-redis', async (req: Request, res: Response) => {
  try {
    await redisClient.set('key', 'value');
    const value = await redisClient.get('key');
    console.log(value);

    await redisClient.hSet('user-session:123', {
      name: 'John',
      surname: 'Smith',
      company: 'Redis',
      age: 29
    })
    await redisClient.close();

    return res.status(500).json({ message: 'successfully set the data' });
  } catch (error) {
    console.log('error in setting redis cache: ', error);
    return res.status(500).json({ error });
  }
});

app.get('/get-redis', async (req: Request, res: Response) => {
  try {
    const RawUserSession = await redisClient.hGetAll('user-session:123');
    const userSession = JSON.stringify(RawUserSession, null, 2);
    await redisClient.close()
    return res.status(200).json({ userSession });
  } catch (error) {
    console.log('error in getting redis cache: ', error);
    return res.status(500).json({ error });
  }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});