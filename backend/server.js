
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const hahwRoutes = require('./routes/hahwRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
    res.send('HAHW Backend Server is Running');
});

app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API is working'
    });
});

app.use('/api/hahw', hahwRoutes);

const PORT = Number(process.env.PORT) || 5000;

connectDB().then(() => {
    const server = app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
        console.log(server.address());
    });

    server.on('error', (error) => {
        console.log('Server Error:', error.message);
    });

}).catch(error => {
    console.log('Database connection failed:', error.message);
});
