
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser'
import {config} from 'dotenv'
import morgan from 'morgan';
import userRoute from "./routes/userRoute.js"
import errorMiddleware from './middlewares/error.middleware.js';
config();
const app=express()
app.use(express.json())
app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    credentials: true,
  })
);



app.use(cookieParser())

app.use(morgan('dev'))

app.get('/ping', (req, res) => {
  res.status(200).send('Pong');
});


// routes of 3 modules
app.use("/api/v1/user",userRoute)


app.use(errorMiddleware);


export default app;