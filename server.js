const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/tasks', taskRoutes);

//Connecting the MongoDB Atlas
const startSever = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected!');

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });        
    } catch (err) {
        console.error('Error in connecting to MongoDB:', err);
        process.exit(1);
    }
};

startSever();