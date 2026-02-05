// Import Library
import express from 'express';
import dotenv from 'dotenv';
import session from 'express-session';
import mongoStore from 'connect-mongo';

// Import Routes
import userRoute from './routes/userRoute.js';

// File Imports
import connectDB from './configs/db.js'


dotenv.config();

const PORT = process.env.PORT;
const app = express();

// Middleware
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hr
    },
    rolling: true,
    store: mongoStore.create({
      mongoUrl: process.env.MONGO_URI
    })
  })
);

// Routes
app.use('/api/auth', userRoute);

//Database Connection
connectDB();

app.listen(PORT, () => {
  console.log(`App is running at http://localhost:${PORT}`)
});