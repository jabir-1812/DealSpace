import 'dotenv/config';
import express from 'express';
import cors from 'cors';

// import connectDatabase from './config/database.js';
import {connectDatabase} from './infrastructure/database/mongoose/connectDatabase.js';
import cookieParser from "cookie-parser";
import userRoutes from './routes/user.routes.js';
import errorHandler from './middlewares/errorHandler.js';
import AppError from './errors/AppError.js';
import { StatusCode } from './constants/statusCodes.js';




const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
        "http://localhost:5173", 
        "http://localhost:5174", 
        "http://localhost:5175"
    ],
    credentials: true, //allow
  })
);

app.use(express.json());
app.use(cookieParser());

app.get('/user/sample', (req, res)=>{
    console.log("accessToken:", req.cookies.accessToken)
    console.log("accessToken:",req.cookies.accessToken);
    console.log("refreshToken:", req.cookies.refreshToken)
    res.json({message: "hello world"});
})
app.get('/user/refresh-token', (req, res)=>{
    console.log("accessToken:", req.cookies.accessToken)
    console.log("refreshToken:", req.cookies.refreshToken)
    res.json({message: "hello world"});
})
app.use('/user', userRoutes);


app.use((req, res, next) => {
    next(new AppError("Route not found", StatusCode.NOT_FOUND));
});


app.use(errorHandler)



const startServer = async (): Promise<void> => {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
