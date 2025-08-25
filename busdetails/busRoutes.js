const express = require('express');
const router = express.Router();
const Bus = require('../bus');

// Fetch all buses
router.get('/', async (req, res) => {
    try {
        const buses = await Bus.find();
        res.json(buses);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch bus data.' });
    }
});

// Fetch buses based on filter criteria
router.post('/filter', async (req, res) => {
    const { route, day } = req.body;
    const filterCriteria = {};

    if (route) filterCriteria['Route'] = route;
    if (day) filterCriteria['Day'] = day;
    console.log('Filter criteria:', filterCriteria);

    try {
        const buses = await Bus.find(filterCriteria);
        res.json(buses);
    } catch (err) {
        res.status(500).json({ error: 'Failed to filter bus data.' });
    }
});

module.exports = router;
