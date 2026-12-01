
const convertHahwData = (temperatureArr) => {
  if (!Array.isArray(temperatureArr)) {
    throw new Error('temperature_arr must be an array');
  }

  // Calculate average
  const getAverage = (values) => {
    const total = values.reduce((sum, value) => sum + value, 0);
    return Number((total / values.length).toFixed(2));
  };

  const axles = temperatureArr.map((row) => {
    if (!Array.isArray(row) || row.length < 27) {
      throw new Error('Invalid axle row data');
    }

    // Left Axle Box: row[1] to row[4]
    const leftAxleBox = getAverage(row.slice(1, 5));

    // Right Axle Box: row[13] to row[16]
    const rightAxleBox = getAverage(row.slice(13, 17));

    return {
      axleNumber: row[0],

      temperature: {
        leftAxleBox,
        rightAxleBox,

        axleBoxDifference: Number(
          Math.abs(leftAxleBox - rightAxleBox).toFixed(2)


        ),

        leftBrakeDisc: row[23],
        rightBrakeDisc: row[24],
        brakeDiscDifference: Number(
          Math.abs(row[23] - row[24]).toFixed(2)
        ),

        leftWheel: row[25],
        rightWheel: row[26],
        wheelDifference: Number(
          Math.abs(row[25] - row[26]).toFixed(2)
        )
      },

      speed: null,
      rawRow: row
    };
  });

  return axles;
};

module.exports = convertHahwData;
