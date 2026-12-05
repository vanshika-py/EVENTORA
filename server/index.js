const cors = require('cors');
const dotenv = require('dotenv')
const express = require('express');
const mongoose = require('mongoose')
const authRoutes = require('./routes/auth');

dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());
//Routes//
app.use('/routes/auth', authRoutes);


const PORT = process.env.PORT || 5400;

app.listen(PORT, () =>{
    console.log(`server is running on ${PORT}`)
})



const connectDB = () => {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('MongoDB Connected Successfully');
        })
        .catch((error) => {
            console.log('MongoDB Connection Failed:', error.message);
            
        });
};

connectDB();