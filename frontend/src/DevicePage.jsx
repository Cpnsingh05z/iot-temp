
import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/hahw";
const ROWS_PER_PAGE = 10;

function DevicePage({ onLogout }) {
  const devices = [
    {
      id: 1,
      name: "KNT",
      zone: "Northern Railway",
      division: "Moradabad",
      location: "KNT",
      fullLocation: "DN, 432B/3E, KNT",
      lastMaintained: "26 Nov 2026, 04:28:48 PM",
      status: "Active"
    },
    {
      id: 2,
      name: "AMRO",
      zone: "Northern Railway",
      division: "Moradabad",
      location: "AMRO",
      fullLocation: "DN, 27C/2T, AMRO",
      lastMaintained: "26 Nov 2026, 04:30:00 PM",
      status: "Active"
    }
  ];

  // Navigation
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);

  // API states
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Device filters
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Axle pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch records for selected device
  useEffect(() => {
    if (!selectedDevice) {
      setRecords([]);
      return;
    }

    const fetchDeviceRecords = async () => {
      try {
        setLoading(true);
        setError("");
        setRecords([]);

        const response = await fetch(
          `${API_URL}/device/${encodeURIComponent(selectedDevice.name)}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch train records");
        }

        setRecords(result.data || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceRecords();
  }, [selectedDevice]);

  // Filter devices
  const filteredDevices = devices.filter((device) => {
    return (
      (!selectedZone || device.zone === selectedZone) &&
      (!selectedDivision || device.division === selectedDivision) &&
      (!selectedLocation || device.location === selectedLocation) &&
      (!selectedStatus || device.status === selectedStatus)
    );
  });

  // Open device
  const handleDeviceDetails = (device) => {
    setSelectedRecord(null);
    setCurrentPage(1);
    setSelectedDevice(device);
  };

  // Open selected train
  const handleViewTrain = (record) => {
    setSelectedRecord(record);
    setCurrentPage(1);
  };

  // Back to devices
  const handleBack = () => {
    setSelectedDevice(null);
    setSelectedRecord(null);
    setRecords([]);
    setError("");
    setCurrentPage(1);
  };

  // Back to train list
  const handleBackToTrainList = () => {
    setSelectedRecord(null);
    setCurrentPage(1);
  };

  // Format date/time in IST
  const formatDateTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
  };

  // Format temperature/speed
  const showValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return "N/A";
    }

    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(2) : "N/A";
  };

  // Vehicle Number:
  // First use actual API field, then rawRow value if available.
  const getVehicleNumber = (record, axle) => {
    return (
      axle.vehicleNumber ??
      record.vehicleNumber ??
      axle.rawRow?.[19] ??
      "N/A"
    );
  };

  // Prefer the actual train Vehicle Type from MongoDB.
  const getVehicleType = (record, axle) => {
    return (
      record.vehicleType ??
      axle.vehicleType ??
      "N/A"
    );
  };

  // Selected train axle data
  const axleRows = selectedRecord?.axles || [];

  // Pagination
  const totalPages = Math.ceil(axleRows.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;

  const currentAxles = axleRows.slice(
    startIndex,
    startIndex + ROWS_PER_PAGE
  );

  return (
    <div className="min-h-screen flex bg-white">

      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-[#0d1424] text-white p-4">
        <h1 className="text-2xl font-bold py-5 mb-10">
          HAHW
        </h1>

        <button
          onClick={handleBack}
          className={`w-full text-left px-4 py-4 rounded-lg ${
            !selectedDevice
              ? "bg-indigo-600"
              : "hover:bg-slate-800"
          }`}
        >
          ▣ &nbsp; Device
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="h-20 border-b bg-white flex items-center justify-end px-8">
          <button
            onClick={onLogout}
            className="bg-red-50 text-red-600 hover:bg-red-100 px-5 py-2 rounded-lg font-semibold transition"
          >
            Logout
          </button>
        </header>

        <section className="p-6">

          {/* ====================================== */}
          {/* TEMPERATURE SUMMARY */}
          {/* ====================================== */}

          {selectedRecord ? (
            <>
              <button
                onClick={handleBackToTrainList}
                className="text-indigo-600 font-medium mb-5"
              >
                ← Back to Train List
              </button>

              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Temperature Summary
                </h2>

                <p className="text-slate-500 mt-2">
                  Vehicle Type: {selectedRecord.vehicleType || "N/A"}
                </p>

                <p className="text-slate-500 text-sm mt-1">
                  Detected:{" "}
                  {formatDateTime(
                    selectedRecord.detectionDateTime ||
                    selectedRecord.createdAt
                  )}
                </p>
              </div>

              {/* Temperature Table */}
              <div className="border rounded-xl shadow-sm overflow-x-auto">
                <table className="w-full min-w-[1800px] text-sm text-left">

                  <thead className="bg-slate-50 text-indigo-600 uppercase">
                    <tr>
                      <th className="p-4 whitespace-nowrap">
                        Axle Number
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Vehicle Number
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Vehicle Type
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Left Axle Box (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Right Axle Box (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Axle Box Diff (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Left Brake Disc (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Right Brake Disc (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Brake Disc Diff (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Left Wheel (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Right Wheel (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Wheel Diff (°C)
                      </th>

                      <th className="p-4 whitespace-nowrap">
                        Speed (Km/H)
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentAxles.length > 0 ? (
                      currentAxles.map((axle, index) => {
                        const temp = axle.temperature || {};

                        return (
                          <tr
                            key={`${selectedRecord._id}-${axle.axleNumber}-${index}`}
                            className="border-t hover:bg-slate-50"
                          >
                            <td className="p-4 whitespace-nowrap">
                              {axle.axleNumber ?? "N/A"}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {getVehicleNumber(selectedRecord, axle)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {getVehicleType(selectedRecord, axle)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.leftAxleBox)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.rightAxleBox)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.axleBoxDifference)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.leftBrakeDisc)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.rightBrakeDisc)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.brakeDiscDifference)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.leftWheel)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.rightWheel)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(temp.wheelDifference)}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {showValue(axle.speed ?? selectedRecord.speed)}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan="13"
                          className="text-center p-8 text-slate-500"
                        >
                          No axle data available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Axle Pagination */}
              <div className="flex flex-wrap justify-between items-center gap-4 mt-5">
                <p className="text-sm text-slate-500">
                  Total Axles: {axleRows.length}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="border rounded px-3 py-2 disabled:opacity-40"
                  >
                    «
                  </button>

                  <button
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    disabled={currentPage === 1}
                    className="border rounded px-3 py-2 disabled:opacity-40"
                  >
                    ‹
                  </button>

                  <span className="px-3 py-2 text-sm">
                    Page {currentPage} of {Math.max(totalPages, 1)}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    disabled={currentPage >= totalPages || totalPages === 0}
                    className="border rounded px-3 py-2 disabled:opacity-40"
                  >
                    ›
                  </button>

                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage >= totalPages || totalPages === 0}
                    className="border rounded px-3 py-2 disabled:opacity-40"
                  >
                    »
                  </button>
                </div>
              </div>
            </>

          ) : selectedDevice ? (

            /* ====================================== */
            /* DEVICE TRAIN LIST */
            /* ====================================== */

            <>
              <button
                onClick={handleBack}
                className="text-indigo-600 font-medium mb-4"
              >
                ← Back to Devices
              </button>

              <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                  <h2 className="text-2xl font-bold">
                    {selectedDevice.name} - Train List
                  </h2>

                  <p className="text-sm text-slate-500 mt-2">
                    {selectedDevice.zone} | {selectedDevice.division} |{" "}
                    {selectedDevice.fullLocation}
                  </p>
                </div>

                <span className="bg-green-50 text-green-600 px-4 py-2 rounded-lg">
                  {selectedDevice.status}
                </span>
              </div>

              {loading ? (
                <div className="text-center p-10 text-slate-500">
                  Loading train records...
                </div>
              ) : error ? (
                <div className="bg-red-50 text-red-600 p-5 rounded-lg">
                  {error}
                </div>
              ) : (
                <div className="w-full rounded-xl border shadow-sm overflow-x-auto">
                  <table className="w-full min-w-[1100px] text-sm text-left">

                    <thead className="bg-slate-50 text-indigo-600 uppercase">
                      <tr>
                        <th className="p-4">S.No</th>
                        <th className="p-4">View</th>
                        <th className="p-4">Vehicle Type</th>
                        <th className="p-4">Zone</th>
                        <th className="p-4">Division</th>
                        <th className="p-4">Location</th>
                        <th className="p-4">Date & Time</th>
                        <th className="p-4">Warnings</th>
                        <th className="p-4">Speed</th>
                      </tr>
                    </thead>

                    <tbody>
                      {records.length > 0 ? (
                        records.map((record, index) => (
                          <tr
                            key={record._id}
                            className="border-t hover:bg-slate-50"
                          >
                            <td className="p-4">
                              {index + 1}
                            </td>

                            <td className="p-4">
                              <button
                                onClick={() => handleViewTrain(record)}
                                className="text-indigo-600 font-semibold hover:text-indigo-800"
                              >
                                View ❯
                              </button>
                            </td>

                            <td className="p-4">
                              {record.vehicleType || "N/A"}
                            </td>

                            <td className="p-4">
                              {record.zone || "N/A"}
                            </td>

                            <td className="p-4">
                              {record.division || "N/A"}
                            </td>

                            <td className="p-4">
                              {record.location || "N/A"}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {formatDateTime(
                                record.detectionDateTime || record.createdAt
                              )}
                            </td>

                            <td className="p-4">
                              {record.warnings ?? 0}
                            </td>

                            <td className="p-4">
                              {showValue(record.speed)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="9"
                            className="text-center p-10 text-slate-500"
                          >
                            No train records available for{" "}
                            {selectedDevice.name}.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {!loading && !error && (
                <p className="text-sm text-slate-500 mt-4">
                  Showing {records.length} train records
                </p>
              )}
            </>

          ) : (

            /* ====================================== */
            /* DEVICE DASHBOARD */
            /* ====================================== */

            <>
              <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
                <h2 className="text-2xl font-bold">
                  Devices
                </h2>

                <div className="flex flex-wrap gap-3">

                  {/* Zone Filter */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 px-1 bg-white text-xs text-slate-500">
                      Zone
                    </label>

                    <select
                      value={selectedZone}
                      onChange={(e) => {
                        setSelectedZone(e.target.value);
                        setSelectedDivision("");
                        setSelectedLocation("");
                      }}
                      className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500"
                    >
                      <option value="">Select All</option>
                      <option value="Northern Railway">
                        Northern Railway
                      </option>
                    </select>
                  </div>

                  {/* Division Filter */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 px-1 bg-white text-xs text-slate-500">
                      Division
                    </label>

                    <select
                      value={selectedDivision}
                      onChange={(e) => {
                        setSelectedDivision(e.target.value);
                        setSelectedLocation("");
                      }}
                      disabled={!selectedZone}
                      className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500 disabled:bg-slate-100"
                    >
                      <option value="">Select All</option>

                      {selectedZone === "Northern Railway" && (
                        <option value="Moradabad">
                          Moradabad
                        </option>
                      )}
                    </select>
                  </div>

                  {/* Location Filter */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 px-1 bg-white text-xs text-slate-500">
                      Location
                    </label>

                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      disabled={!selectedDivision}
                      className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500 disabled:bg-slate-100"
                    >
                      <option value="">Select All</option>

                      {selectedDivision === "Moradabad" && (
                        <>
                          <option value="KNT">KNT</option>
                          <option value="AMRO">AMRO</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Status Filter */}
                  <div className="relative">
                    <label className="absolute -top-2 left-3 px-1 bg-white text-xs text-slate-500">
                      Status
                    </label>

                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500"
                    >
                      <option value="">Select All</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Device Table */}
              <div className="w-full rounded-xl border shadow-sm overflow-x-auto">
                <table className="w-full min-w-[950px] table-fixed text-sm text-left">

                  <thead className="bg-slate-50 text-indigo-600 uppercase">
                    <tr>
                      <th className="p-3 w-[6%]">S.No</th>
                      <th className="p-3 w-[12%]">Action</th>
                      <th className="p-3 w-[10%]">Device Name</th>
                      <th className="p-3 w-[13%]">Zone</th>
                      <th className="p-3 w-[12%]">Division</th>
                      <th className="p-3 w-[13%]">Location</th>
                      <th className="p-3 w-[22%]">Last Maintained On</th>
                      <th className="p-3 w-[12%]">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDevices.length > 0 ? (
                      filteredDevices.map((device, index) => (
                        <tr
                          key={device.id}
                          className="border-t hover:bg-slate-50"
                        >
                          <td className="p-3">
                            {index + 1}
                          </td>

                          <td className="p-3">
                            <button
                              onClick={() => handleDeviceDetails(device)}
                              className="text-indigo-600 font-medium hover:text-indigo-800"
                            >
                              See Details ❯
                            </button>
                          </td>

                          <td className="p-3">
                            {device.name}
                          </td>

                          <td className="p-3">
                            {device.zone}
                          </td>

                          <td className="p-3">
                            {device.division}
                          </td>

                          <td className="p-3">
                            {device.fullLocation}
                          </td>

                          <td className="p-3">
                            {device.lastMaintained}
                          </td>

                          <td className="p-3">
                            <span
                              className={`inline-block px-3 py-2 rounded-md ${
                                device.status === "Active"
                                  ? "bg-green-50 text-green-600"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              {device.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="8"
                          className="text-center p-8 text-slate-500"
                        >
                          No devices found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-slate-500 mt-4">
                Showing {filteredDevices.length} of {devices.length} devices
              </p>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default DevicePage;
