const express = require('express');
const router = express.Router();
const Bus = require('../bus');

// Route: Search by Place
router.post('/', async (req, res) => {
    const { from, to, day, time } = req.body;
    console.log('Request body:', req.body);


    const timeRanges = {
        morning: { start: '06:30', end: '09:00' },
        halfday: { start: '12:00', end: '15:00' },
        fullday: { start: '16:00', end: '18:30' },
    };

    const timeRange = timeRanges[time.toLowerCase()];
           
    try {
        const buses = await Bus.find({
            'Start-Point': from,
            'End-Point': to,
            'Day': day,
            'Time': { $gte: timeRange.start, $lte: timeRange.end },
        });
        console.log('Query:', {
    'Start-Point': from,
    'End-Point': to,
    'Day': day,
    'Time': { $gte: timeRange.start, $lte: timeRange.end },
});

       
        res.json(buses);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch bus data.' });
    }
});

module.exports = router;
