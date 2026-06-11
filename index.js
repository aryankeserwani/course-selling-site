const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// middleware
app.use(express.json());

// connect to MongoDB
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/course-selling';
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// basic route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// routers
const coursesRouter = require('./routes/courses');

app.use('/api/courses', coursesRouter);

// purchase endpoints defined inline below (no separate file required)

const Purchase = require('./models/Purchase');
const Course = require('./models/Course');

// create a purchase
app.post('/api/purchases', async (req, res) => {
  try {
    const { userId, courseId } = req.body;
    if (!userId || !courseId) {
      return res.status(400).json({ error: 'userId and courseId are required' });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const purchase = new Purchase({
      userId,
      courseId,
      price: course.price
    });

    await purchase.save();
    res.status(201).json(purchase);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// get purchases for a specific user
app.get('/api/purchases', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ error: 'userId query parameter required' });
    }

    const purchases = await Purchase.find({ userId }).populate('courseId');
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// get a single purchase by id
app.get('/api/purchases/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id).populate('courseId');
    if (!purchase) return res.status(404).json({ error: 'Purchase not found' });
    res.json(purchase);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});