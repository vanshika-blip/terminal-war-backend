const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const applicantSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  college: String,
  course: String,
  portfolio: String,
  linkedin: String,
  submittedAt: { type: Date, default: Date.now }
});

const Applicant = mongoose.model('Applicant', applicantSchema);

app.post('/api/apply', async (req, res) => {
  try {
    const applicant = new Applicant(req.body);
    await applicant.save();
    res.status(201).json({ message: 'Application saved!' });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.get('/api/applicants', async (req, res) => {
  const data = await Applicant.find().sort({ submittedAt: -1 });
  res.json(data);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));