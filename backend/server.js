const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Root health route
app.get('/', (req, res) => {
  res.send('Integrated Learning Portal Backend API is running!');
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/exams', require('./routes/exam'));
app.use('/api/attempts', require('./routes/attempt'));
app.use('/api/reports', require('./routes/report'));
app.use('/api/courses', require('./routes/course'));
app.use('/api/study-materials', require('./routes/studyMaterial'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/notifications', require('./routes/notification'));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
