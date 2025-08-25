const mongoose = require('mongoose');

const BusSchema = new mongoose.Schema({
    "Bus-No": Number,
    "Route": String,
    "Number-plate": String,
    "Driver-Name": String,
    "Driver-Number": String,
    "Conductor-Name": String,
    "Conductor-Number": String,
    "Start-Point": String,
    "End-Point": String,
    "Time": String,
    "Day": String,
});
module.exports = mongoose.model('Bus', BusSchema, 'bus'); 

