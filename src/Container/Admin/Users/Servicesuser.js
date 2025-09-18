import AdminBody from "../../../Component/Admin/AdminBody";
import { FiSearch, FiFilter, FiEye } from "react-icons/fi";
import { GoPencil } from "react-icons/go";
import { FaRegTrashCan } from "react-icons/fa6";
import { useState } from "react";

const Servicesuser = () => {
  const [isFilter, setIsFilter] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [rows, setRows] = useState([
    {
      id: 1,
      date: "2025-06-10",
      fullName: "Vishwajit Kadam",
      username: "vishwajit123",
      role: "Admin",
      status: "Active",
      checked: false,
    },
    {
      id: 2,
      date: "2025-06-15",
      fullName: "Yash Alhat",
      username: "yasha@123",
      role: "Editor",
      status: "Inactive",
      checked: false,
    },
    {
      id: 3,
      date: "2025-08-20",
      fullName: "Gaurav Patil",
      username: "Gaurav_123",
      role: "User",
      status: "Active",
      checked: false,
    },
  ]);

  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = () => {
    const newState = !selectAll;
    setSelectAll(newState);
    setRows(rows.map((row) => ({ ...row, checked: newState })));
  };

  const handleRowCheck = (id) => {
    const updated = rows.map((row) =>
      row.id === id ? { ...row, checked: !row.checked } : row
    );
    setRows(updated);
    setSelectAll(updated.every((row) => row.checked));
  };

  const getFilteredData = () => {
    const today = new Date();
    let filtered = [...rows];

    if (filter === "Today") {
      filtered = filtered.filter(
        (item) => new Date(item.date).toDateString() === today.toDateString()
      );
    }
    if (filter === "Yesterday") {
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      filtered = filtered.filter(
        (item) =>
          new Date(item.date).toDateString() === yesterday.toDateString()
      );
    }
    if (filter === "30 Days") {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(today.getDate() - 30);
      filtered = filtered.filter(
        (item) => new Date(item.date) >= thirtyDaysAgo
      );
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.fullName.toLowerCase().includes(search.toLowerCase()) ||
          item.username.toLowerCase().includes(search.toLowerCase()) ||
          item.role.toLowerCase().includes(search.toLowerCase()) ||
          item.status.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredData = getFilteredData();

  return (
    <AdminBody
      content={
        <div className="page-wrapper w-full text-white text-xs">
          <h4 className="text-lg font-semibold mb-4">Services Users</h4>

          {/* ✅ Main Card */}
          <div className="card-body bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-5 rounded-2xl shadow-xl border border-blue-900">
            {/* Header Tools */}
            <div className="card-header flex items-center justify-between flex-wrap gap-3">
              <p className="text-base font-medium text-slate-300">
                Manage service users and roles
              </p>
              <div className="flex gap-3 text-xl items-center">
                {/* Search */}
                <div className="relative font-normal">
                  <input
                    type="text"
                    className="outline-none rounded-lg text-gray-200 px-3 py-2 text-sm bg-slate-800/70 border border-blue-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search ? (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute top-2 right-3 text-slate-400 hover:text-white text-sm cursor-pointer"
                    >
                      ✕
                    </button>
                  ) : (
                    <FiSearch className="absolute top-2 right-3 text-slate-400 cursor-pointer" />
                  )}
                </div>

                {/* Filter */}
                <div className="relative">
                  <FiFilter
                    className="cursor-pointer text-xl text-slate-300 hover:text-white"
                    onClick={() => setIsFilter(!isFilter)}
                  />
                  {isFilter && (
                    <div className="absolute top-7 right-0 z-10 bg-slate-900 text-sm shadow-xl shadow-slate-950 rounded-lg border border-slate-700 animate-fadeIn">
                      <ul>
                        {["All", "Today", "Yesterday", "30 Days"].map(
                          (option) => (
                            <li
                              key={option}
                              onClick={() => {
                                setFilter(option);
                                setIsFilter(false);
                              }}
                              className={`px-4 py-2 text-slate-300 font-medium cursor-pointer border-b border-slate-800 hover:text-white hover:bg-slate-700 transition-all ${
                                filter === option ? "bg-slate-700" : ""
                              }`}
                            >
                              {option}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ✅ Table */}
            <div className="mt-6 w-full overflow-auto rounded-xl border border-blue-900 shadow-lg shadow-slate-950">
              <table className="w-full border-collapse">
                <thead className="bg-gradient-to-r from-gray-600 via-gray-600 to-gray-600">
                  <tr>
                    <th className="p-3 text-sm font-semibold text-white ps-2">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th className="p-3 text-sm text-center font-semibold text-white">
                      Sr. No.
                    </th>
                    <th className="p-3 text-sm text-center font-semibold text-white">
                      Date
                    </th>
                    <th className="p-3 text-sm text-start font-semibold text-white">
                      Full Name
                    </th>
                    <th className="p-3 text-sm text-start font-semibold text-white">
                      Username
                    </th>
                    <th className="p-3 text-sm text-center font-semibold text-white">
                      Role
                    </th>
                    <th className="p-3 text-sm text-center font-semibold text-white">
                      Status
                    </th>
                    <th className="p-3 text-sm font-semibold text-white">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length > 0 ? (
                    filteredData.map((row, index) => (
                      <tr
                        key={row.id}
                        className={`border-b border-slate-800 transition-all duration-300 ease-in-out 
                          hover:bg-gradient-to-r hover:from-slate-700 hover:via-slate-600 hover:to-slate-700 hover:shadow-lg hover:scale-[1.01] 
                          ${
                            row.checked
                              ? "bg-slate-800/60"
                              : index % 2 === 0
                              ? "bg-slate-900/40"
                              : "bg-slate-800/30"
                          }`}
                      >
                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={row.checked}
                            onChange={() => handleRowCheck(row.id)}
                          />
                        </td>
                        <td className="p-2 text-sm text-center text-slate-400">
                          {index + 1}
                        </td>
                        <td className="p-2 text-sm text-center text-slate-400">
                          {new Date(row.date).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="p-2 text-sm font-medium text-slate-200">
                          {row.fullName}
                        </td>
                        <td className="p-2 text-sm text-slate-400">
                          {row.username}
                        </td>
                        <td className="p-2 text-sm text-center text-slate-400">
                          {row.role}
                        </td>
                        <td className="p-2 text-sm text-center">
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              row.status === "Active"
                                ? "bg-green-700 text-white"
                                : "bg-red-700 text-white"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="p-2 text-sm text-center">
                          <div className="flex gap-2 items-center justify-center">
                            <button
                              className="bg-gray-700 hover:bg-gray-800 p-2 rounded-lg text-white transition-all duration-200 hover:scale-110"
                              title="View"
                            >
                              <FiEye />
                            </button>
                            <button
                              className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-indigo-600 hover:to-indigo-700 p-2 rounded-lg text-white transition-all duration-200 hover:scale-110"
                              title="Edit"
                            >
                              <GoPencil />
                            </button>
                            <button
                              className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-red-600 hover:to-red-700 p-2 rounded-lg text-white transition-all duration-200 hover:scale-110"
                              title="Delete"
                            >
                              <FaRegTrashCan />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="8"
                        className="text-center py-3 text-slate-400"
                      >
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }
    />
  );
};

export default Servicesuser;
