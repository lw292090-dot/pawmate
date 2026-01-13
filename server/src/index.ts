import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import petsRoutes from './routes/pets';
import authRoutes from './routes/auth';
// import applicationsRoutes from './routes/applications'; // TODO

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/pets', petsRoutes);
app.use('/api/auth', authRoutes);
// app.use('/api/applications', applicationsRoutes);

app.get('/', (req, res) => {
    res.send('Pawmate API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
