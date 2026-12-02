
const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const {
    getAllHahwRecords,
    getHahwRecordsByDevice,
    getHahwRecordById,
    createHahwRecord,
    deleteHahwRecord,
    importHahwData
} = require('../controllers/hahwController');

// Development-only authentication bypass for local API testing
const developmentAuth = (req, res, next) => {
    if (process.env.NODE_ENV === 'development') {
        return next();
    }

    return authMiddleware(req, res, next);
};

// Get all HAHW records
router.get('/', developmentAuth, getAllHahwRecords);

// Get KNT or AMRO records
router.get('/device/:deviceCode', developmentAuth, getHahwRecordsByDevice);

// Import temperature data
router.post('/import', developmentAuth, importHahwData);

// Get one record
router.get('/:id', developmentAuth, getHahwRecordById);

// Create record
router.post('/', developmentAuth, createHahwRecord);

// Delete record
router.delete('/:id', developmentAuth, deleteHahwRecord);

module.exports = router;
