import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import apiRouter from './routes/index';
dotenv.config();
const PORT = process.env.PORT;

const app = express();

app.use('/api', apiRouter);
app.get('/', (req: Request, res: Response) => {
    res.send('OK');
});
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});
