import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import connectDatabase from './config/database.js';
import cookieParser from "cookie-parser";
import userRoutes from './routes/user.routes.js';




const app = express();

const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin: 'http://localhost:5173',
    }),
);

app.use(express.json());
app.use(cookieParser());

app.use('/user', userRoutes);

const startServer = async (): Promise<void> => {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
