const mongoose = require('mongoose');

// 1. Temperature Schema
const temperatureSchema = new mongoose.Schema({

    leftAxleBox: {
        type: Number,
        default: null
    },
    rightAxleBox: {
        type: Number,
        default: null
    },
    axleBoxDifference: {
        type: Number,
        default: null
    },

    leftBrakeDisc: {
        type: Number,
        default: null
    },
    rightBrakeDisc: {
        type: Number,
        default: null
    },
    brakeDiscDifference: {
        type: Number,
        default: null
    },

    leftWheel: {
        type: Number,
        default: null
    },
    rightWheel: {
        type: Number,
        default: null
    },
    wheelDifference: {
        type: Number,
        default: null
    }

}, { _id: false });


// 2. Axle Schema
const axleSchema = new mongoose.Schema({

    axleNumber: {
        type: Number,
        required: true
    },

    temperature: {
        type: temperatureSchema,
        default: () => ({})
    },

    speed: {
        type: Number,
        default: null
    },

    rawRow: {
        type: [mongoose.Schema.Types.Mixed],
        default: []
    }

}, { _id: false });


// 3. Main HAHW Schema
const hahwSchema = new mongoose.Schema({

    axles: {
        type: [axleSchema],
        default: []
    }

}, {
    timestamps: true
});


// 4. Export Model
const HahwRecord = mongoose.model('HahwRecord', hahwSchema);

module.exports = HahwRecord;