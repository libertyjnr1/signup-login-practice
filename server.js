const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

dns.setServers(['1.1.1.1']);

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((error) => {
        console.log('MongoDB connection failed');
        console.log(error);
    });