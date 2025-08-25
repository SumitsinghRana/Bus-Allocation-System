const express = require('express');
const router = express.Router();
const Bus = require('../bus'); 

router.post('/', async (req, res) => {
    console.log('Request received at search/plate:', req.body); //isko check krna for req received..
    let { plate } = req.body;
    
    plate = plate.replace(/[^a-zA-Z0-9]/g, ''); // Remove anything that isn't a number or letter
    plate = plate.replace(/\s+/g, ''); // Remove any spaces
    console.log('Sanitized plate:', plate);
    

    try {
        const buses = await Bus.find({ "Number-plate": new RegExp(`^${plate}$`, 'i') });
        console.log('Bus fetched:', buses); 
        if (!buses) {
            return res.status(404).json({ error: 'Bus not found.' });
        }
        res.json(buses);
    } catch (err) {
        console.error('Error fetching bus data:', err);
        res.status(500).json({ error: 'Failed to fetch bus data.' });
    }
});


module.exports = router;
