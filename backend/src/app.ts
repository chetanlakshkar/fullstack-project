import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express(
)
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials:true}))

export default app;