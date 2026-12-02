
const mongoose = require('mongoose');

// ==========================================
// 1. TEMPERATURE SCHEMA
// ==========================================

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


// ==========================================
// 2. AXLE SCHEMA
// ==========================================

const axleSchema = new mongoose.Schema({
    axleNumber: {
        type: Number,
        required: true
    },

    // Vehicle identification
    vehicleNumber: {
        type: String,
        default: null
    },

    // Loco, LHB Coach, ICF Coach, Wagon etc.
    vehicleType: {
        type: String,
        default: null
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


// ==========================================
// 3. MAIN HAHW SCHEMA
// ==========================================

const hahwSchema = new mongoose.Schema({
    deviceCode: {
        type: String,
        enum: ['KNT', 'AMRO'],
        default: null
    },

    vehicleType: {
        type: String,
        enum: [
            'Passenger(Vande Bharat)',
            'Passenger(ICF)',
            'Passenger(LHB)',
            'Goods'
        ],
        default: null
    },

    zone: {
        type: String,
        default: null
    },

    division: {
        type: String,
        default: null
    },

    location: {
        type: String,
        default: null
    },

    detectionDateTime: {
        type: Date,
        default: null
    },

    speed: {
        type: Number,
        default: null
    },

    warnings: {
        type: Number,
        default: 0
    },

    // Dynamic axle records
    axles: {
        type: [axleSchema],
        default: []
    }

}, { timestamps: true });


const HahwRecord = mongoose.model('HahwRecord', hahwSchema);

module.exports = HahwRecord;
