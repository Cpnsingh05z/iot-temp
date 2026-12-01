
const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const {
  getAllHahwRecords,
  getHahwRecordById,
  createHahwRecord,
  deleteHahwRecord,
  importHahwData
} = require('../controllers/hahwController');

// All routes below require a valid JWT token

// GET all records
router.get('/', authMiddleware, getAllHahwRecords);

// Import HAHW data
router.post('/import', authMiddleware, importHahwData);

// GET one record
router.get('/:id', authMiddleware, getHahwRecordById);

// POST new record
router.post('/', authMiddleware, createHahwRecord);

// DELETE record
router.delete('/:id', authMiddleware, deleteHahwRecord);

module.exports = router;
