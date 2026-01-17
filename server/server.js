import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
 
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js"
import showRouter from './routes/showRoutes.js';
import bookingRouter from './routes/bookingRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import userRouter from './routes/userRoutes.js';
import { protectAdmin } from './middleware/auth.js';
import authRouter from './routes/authRoutes.js';
import { jwtAuth } from './middleware/jwtAuth.js';


const app = express();
const port = 3000;

await connectDB()

// Middleware
app.use(express.json({ limit: '2mb' }));
app.use(cors());
// Attach Clerk auth only to routes that require authentication

// API Routes
app.get('/', (req, res) => res.send('Server is Live!'));
app.use("/api/inngest", serve({ client: inngest, functions }));
app.use('/api/show', showRouter);
app.use('/api/auth', authRouter);
app.use('/api/booking', jwtAuth, bookingRouter);
app.use('/api/admin', jwtAuth, protectAdmin, adminRouter);
app.use('/api/user', jwtAuth, userRouter);


// Start server
app.listen(port, () => console.log(`Server listening at http://localhost:${port}`));
