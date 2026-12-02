
const validateTrainAxles = (vehicleType, axles) => {
    if (!Array.isArray(axles) || axles.length === 0) {
        throw new Error("At least one axle record is required");
    }

    if (vehicleType !== "Passenger(LHB)") {
        return true;
    }

    const vehicles = {};

    for (const axle of axles) {
        const { vehicleNumber, vehicleType: axleVehicleType, axleNumber } = axle;

        if (!vehicleNumber || !axleVehicleType) {
            throw new Error(
                "Every LHB axle must contain vehicleNumber and vehicleType"
            );
        }

        if (!Number.isInteger(axleNumber) || axleNumber < 1) {
            throw new Error("Every axle must have a valid axleNumber");
        }

        if (!vehicles[vehicleNumber]) {
            vehicles[vehicleNumber] = {
                vehicleType: axleVehicleType,
                axleNumbers: []
            };
        }

        if (vehicles[vehicleNumber].vehicleType !== axleVehicleType) {
            throw new Error(
                `Inconsistent vehicle type for ${vehicleNumber}`
            );
        }

        if (vehicles[vehicleNumber].axleNumbers.includes(axleNumber)) {
            throw new Error(
                `Duplicate axle number ${axleNumber} in ${vehicleNumber}`
            );
        }

        vehicles[vehicleNumber].axleNumbers.push(axleNumber);
    }

    if (vehicles.Vehicle1?.vehicleType !== "Loco") {
        throw new Error("Vehicle1 must be Loco");
    }

    const locoAxleCount = vehicles.Vehicle1.axleNumbers.length;

    if (![4, 6].includes(locoAxleCount)) {
        throw new Error("Loco must have either 4 or 6 axles");
    }

    for (const [vehicleNumber, vehicle] of Object.entries(vehicles)) {
        if (vehicleNumber === "Vehicle1") continue;

        if (vehicle.vehicleType !== "LHB Coach") {
            throw new Error(
                `${vehicleNumber} must be an LHB Coach`
            );
        }

        if (vehicle.axleNumbers.length !== 4) {
            throw new Error(
                `${vehicleNumber} must have exactly 4 axles`
            );
        }
    }

    return true;
};

module.exports = validateTrainAxles;
