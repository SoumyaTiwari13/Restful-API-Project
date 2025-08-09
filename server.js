import express from 'express';
const app = express();
import userRoutes from './routes/userRoutes.js';
import logger from './middleware/logger.js';

app.use(express.json());          // To parse JSON bodies
app.use(logger);                  // Custom logger middleware
app.use('/api', userRoutes);      // Mount all user routes under /api

// Handle 404
app.get('/' , (req, res) => {
    res.send("Welcome to root route");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`SERVER CONNECTED TO PORT ${PORT}`);
});