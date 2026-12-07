import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from "./config/db.js";
import authRouter from './routes/auhRoutes.js';
import studentRouter from './routes/studentRoutes.js';
import bookRouter from './routes/bookRoutes.js';

const PORT = process.env.PORT || 8000;
const app=express();

//Middleware
app.use(cors());
app.use(express.json());
//DB
connectDB();
//ROUTES
app.use("/api/auth", authRouter);
app.use("/api/students",studentRouter)
app.use('/api/books',bookRouter)

app.get('/', (req, res) => {
    res.send('API WORKING');
});

const server = app.listen(PORT, () => {
    console.log(`Server Started on http://localhost:${PORT}`);
});

server.on('close', () => {
    console.log('Server closed');
});