import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import cors from 'cors';

import authRouter from './Routes/authRoutes.js';
import profileRouter from './Routes/profileRoutes.js';
import contactRouter from './Routes/contactRoutes.js';
import messageRouter from './Routes/messageRoutes.js';
import setupSocketServer from './socket.js';

dotenv.config();

const app = express();
const origin = process.env.ORIGIN;
const port = process.env.PORT;
const database = process.env.DATABASE_URL;

app.use(
    cors({
        origin: origin,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    })
);

app.use(cookieParser());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/profile', profileRouter);
app.use('/contacts', contactRouter);
app.use('/messages', messageRouter);

const server = app.listen(port, () => console.log(`Server is Running at ${port}`));
setupSocketServer(server);
mongoose.connect(database).then(() => console.log('Database Connected')).catch((e) => console.log(e.message));