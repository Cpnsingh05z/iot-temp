
const HahwRecord = require('../models/HahwRecord');
const convertHahwData = require('../utils/convertHahwData');
const validateTrainAxles = require('../utils/validateTrainAxles');


// ==========================================
// VALID VEHICLE TYPES
// ==========================================

const validVehicleTypes = [
    'Passenger(Vande Bharat)',
    'Passenger(ICF)',
    'Passenger(LHB)',
    'Goods'
];


// ==========================================
// HELPER: CALCULATE TEMPERATURE DIFFERENCES
// ==========================================

const processAxles = (axles) => {
    return axles.map((axle) => {
        const temp = axle.temperature || {};

        const getDifference = (left, right) => {
            if (left == null || right == null) {
                return null;
            }

            return Math.abs(Number(left) - Number(right));
        };

        return {
            ...axle,

            // Preserve vehicle identification
            vehicleNumber: axle.vehicleNumber ?? null,
            vehicleType: axle.vehicleType ?? null,

            temperature: {
                ...temp,

                axleBoxDifference: getDifference(
                    temp.leftAxleBox,
                    temp.rightAxleBox
                ),

                brakeDiscDifference: getDifference(
                    temp.leftBrakeDisc,
                    temp.rightBrakeDisc
                ),

                wheelDifference: getDifference(
                    temp.leftWheel,
                    temp.rightWheel
                )
            }
        };
    });
};


// ==========================================
// 1. GET ALL HAHW RECORDS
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
// 2. GET RECORDS BY DEVICE
// ==========================================

const getHahwRecordsByDevice = async (req, res) => {
    try {
        const { deviceCode } = req.params;

        if (!['KNT', 'AMRO'].includes(deviceCode)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid device code. Use KNT or AMRO.'
            });
        }

        const records = await HahwRecord.find({
            deviceCode
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: records.length,
            deviceCode,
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
// 3. GET SINGLE RECORD BY ID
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
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// ==========================================
// 4. CREATE NEW HAHW RECORD
// ==========================================

const createHahwRecord = async (req, res) => {
    try {
        const {
            deviceCode,
            vehicleType,
            zone,
            division,
            location,
            detectionDateTime,
            speed,
            warnings,
            axles
        } = req.body;

        if (!Array.isArray(axles) || axles.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a non-empty axles array'
            });
        }

        if (vehicleType && !validVehicleTypes.includes(vehicleType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid vehicle type'
            });
        }

        if (deviceCode && !['KNT', 'AMRO'].includes(deviceCode)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid device code'
            });
        }

        // Validate train configuration
        validateTrainAxles(vehicleType, axles);

        // Calculate differences and preserve vehicle fields
        const processedAxles = processAxles(axles);

        const newRecord = await HahwRecord.create({
            deviceCode,
            vehicleType,
            zone,
            division,
            location,
            detectionDateTime,
            speed,
            warnings,
            axles: processedAxles
        });

        res.status(201).json({
            success: true,
            message: 'HAHW record saved successfully',
            axleCount: newRecord.axles.length,
            data: newRecord
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// ==========================================
// 5. IMPORT HAHW TEMPERATURE DATA
// ==========================================

const importHahwData = async (req, res) => {
    try {
        const {
            temperature_arr,
            deviceCode,
            vehicleType,
            zone,
            division,
            location,
            detectionDateTime,
            speed,
            warnings
        } = req.body;

        if (!Array.isArray(temperature_arr) || temperature_arr.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'temperature_arr is required'
            });
        }

        if (vehicleType && !validVehicleTypes.includes(vehicleType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid vehicle type'
            });
        }

        if (deviceCode && !['KNT', 'AMRO'].includes(deviceCode)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid device code'
            });
        }

        // Convert raw sensor data into axle records
        const axles = convertHahwData(temperature_arr);

        // Validate converted data
        validateTrainAxles(vehicleType, axles);

        // Calculate differences
        const processedAxles = processAxles(axles);

        const record = await HahwRecord.create({
            deviceCode,
            vehicleType,
            zone,
            division,
            location,
            detectionDateTime,
            speed,
            warnings,
            axles: processedAxles
        });

        res.status(201).json({
            success: true,
            message: 'HAHW data imported successfully',
            axleCount: record.axles.length,
            data: record
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// ==========================================
// 6. DELETE RECORD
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


// ==========================================
// 7. EXPORT CONTROLLERS
// ==========================================

module.exports = {
    getAllHahwRecords,
    getHahwRecordsByDevice,
    getHahwRecordById,
    createHahwRecord,
    deleteHahwRecord,
    importHahwData
};
