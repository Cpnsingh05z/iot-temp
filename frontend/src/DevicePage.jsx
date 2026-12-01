
import { useState } from "react";

function DevicePage({ onLogout }) {

  // Demo device data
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

  // Filter states
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Filter devices
  const filteredDevices = devices.filter((device) => {
    return (
      (!selectedZone || device.zone === selectedZone) &&
      (!selectedDivision || device.division === selectedDivision) &&
      (!selectedLocation || device.location === selectedLocation) &&
      (!selectedStatus || device.status === selectedStatus)
    );
  });

  return (
    <div className="min-h-screen flex bg-white">

      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-[#0d1424] text-white p-4">

        <h1 className="text-2xl font-bold py-5 mb-10">
          HAHW
        </h1>

        <button className="w-full text-left px-4 py-4 rounded-lg bg-indigo-600">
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

        {/* Device Section */}
        <section className="p-6">

          {/* Heading and Filters */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

            <h2 className="text-2xl font-bold">
              Devices
            </h2>

            <div className="flex flex-wrap gap-3">

              {/* Zone */}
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

              {/* Division */}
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
                  className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
                >
                  <option value="">Select All</option>

                  {selectedZone === "Northern Railway" && (
                    <option value="Moradabad">
                      Moradabad
                    </option>
                  )}

                </select>

              </div>

              {/* Location */}
              <div className="relative">

                <label className="absolute -top-2 left-3 px-1 bg-white text-xs text-slate-500">
                  Location
                </label>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  disabled={!selectedDivision}
                  className="border border-slate-300 rounded-xl px-3 pt-3 pb-2 min-w-40 outline-none focus:border-indigo-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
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

              {/* Status */}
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

              {/* Add New Device */}
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold transition">
                Add New Device
              </button>

            </div>
          </div>

          {/* Device Table */}
          <div className="w-full rounded-xl border shadow-sm overflow-hidden">

            <table className="w-full table-fixed text-sm text-left">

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
                      <td className="p-3 break-words">
                        {index + 1}
                      </td>

                      <td className="p-3 break-words">
                        <button className="text-indigo-600 font-medium">
                          See Details ❯
                        </button>
                      </td>

                      <td className="p-3 break-words">
                        {device.name}
                      </td>

                      <td className="p-3 break-words">
                        {device.zone}
                      </td>

                      <td className="p-3 break-words">
                        {device.division}
                      </td>

                      <td className="p-3 break-words">
                        {device.fullLocation}
                      </td>

                      <td className="p-3 break-words">
                        {device.lastMaintained}
                      </td>

                      <td className="p-3 break-words">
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

          {/* Device Count */}
          <p className="text-sm text-slate-500 mt-4">
            Showing {filteredDevices.length} of {devices.length} devices
          </p>

        </section>

      </main>

    </div>
  );
}

export default DevicePage;
