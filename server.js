const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const PORT = 5000;

// App setup
const app = express();
app.use(cors());
app.use(express.json());

// Serve static files 
app.use(express.static(path.join(__dirname))); 

// Serve the html.html at the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'html.html')); 
});


// Routes for search by place and search by plate
const placeRouter = require('./searchbyplace/placeRoutes');
const plateRouter = require('./searchbyplate/plateRoutes');

app.use('/search/place', placeRouter);
app.use('/search/plate', plateRouter);

const busRoutes = require('./busdetails/busRoutes');
app.use('/buses', busRoutes);


// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/busesinfo', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('Connected to MongoDB successfully'))
    .catch((err) => console.error('Failed to connect to MongoDB:', err));

// Handle unknown routes
app.use((req, res) => {
    res.status(404).send('Endpoint not found');
});


// Start server

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
