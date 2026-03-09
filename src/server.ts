import express from 'express'
import cors from 'cors'
import * as dotenv from 'dotenv'
import { prisma } from './lib/prisma'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json())

app.get('/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'OK', database: 'connected' })
    } catch (error) {
        console.error('DB Error:', error)
        res.status(500).json({ error: 'Database connection failed' })
    }
});

app.get('/test-data', async (req, res) => {
    try {
        const users = await prisma.user.findMany({ take: 5 })
        res.json({ users })
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch data' })
    }
});

app.post('/generate', (req, res) => {
    res.json({ message: 'Endpoint /generate ready for implementation' })
});

app.listen(PORT, ()=> {
    console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
})