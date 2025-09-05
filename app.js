import express from 'express';
import dotenv from 'dotenv';
import donationRoutes from './routes/donationRoutes.js';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/donations', donationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Donation backend running on port ${PORT}`);
});
