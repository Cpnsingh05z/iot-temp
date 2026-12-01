
const HahwRecord = require('../models/HahwRecord');
const convertHahwData = require('../utils/convertHahwData');


// ==========================================
// 1. GET ALL RECORDS
// ==========================================

const getAllHahwRecords = async (req, res) => {

    try {

        const records = await HahwRecord.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: records.length,
            data: records
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// ==========================================
// 2. GET SINGLE RECORD BY ID
// ==========================================

const getHahwRecordById = async (req, res) => {

    try {

        const record = await HahwRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: 'HAHW record not found'
            });
        }

        res.status(200).json({
            success: true,
            data: record
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// ==========================================
// 3. CREATE NEW HAHW RECORD
// ==========================================

const createHahwRecord = async (req, res) => {

    try {

        // Check request body
        console.log('Content-Type:', req.headers['content-type']);
        console.log('Request Body:', req.body);

        if (!req.body) {
            return res.status(400).json({
                success: false,
                message: 'Request body is missing'
            });
        }

        const { axles } = req.body;

        // Validate axles array
        if (!Array.isArray(axles) || axles.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a non-empty axles array'
            });
        }

        // Save record in MongoDB
        const newRecord = await HahwRecord.create({
            axles
        });

        res.status(201).json({
            success: true,
            message: 'HAHW record saved successfully',
            data: newRecord
        });

    } catch (error) {

        console.log('POST Error:', error.message);

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


// ==========================================
// 4. DELETE RECORD BY ID
// ==========================================

const deleteHahwRecord = async (req, res) => {

    try {

        const deletedRecord = await HahwRecord.findByIdAndDelete(
            req.params.id
        );

        if (!deletedRecord) {
            return res.status(404).json({
                success: false,
                message: 'HAHW record not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'HAHW record deleted successfully'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



const importHahwData = async (req, res) => {
  try {
    const { temperature_arr } = req.body;

    if (!Array.isArray(temperature_arr) || temperature_arr.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'temperature_arr is required'
      });
    }

    const axles = convertHahwData(temperature_arr);

    const record = await HahwRecord.create({
      axles
    });

    return res.status(201).json({
      success: true,
      message: 'HAHW data imported successfully',
      axleCount: axles.length,
      data: record
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 5. EXPORT ALL CONTROLLERS
// ==========================================

module.exports = {
  getAllHahwRecords,
  getHahwRecordById,
  createHahwRecord,
  deleteHahwRecord,
  importHahwData
};
