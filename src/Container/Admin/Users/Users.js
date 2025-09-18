import AdminBody from "../../../Component/Admin/AdminBody";
import { FiSearch, FiFilter } from "react-icons/fi";
import { FaUserPlus, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Users = () => {
  const [isFilter, setIsFilter] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState([
    {
      id: 1,
      date: "2025-06-10",
      name: "Shubham Ghusalkar",
      business: "Tech Spark Pvt Ltd",
      email: "shubham@gmail.com",
      mobile: "1234567890",
      campaign: "Google Ads",
      status: "Active",
      checked: false,
    },
    {
      id: 2,
      date: "2025-06-15",
      name: "Rutik Vyawahare",
      business: "Fashion Hub",
      email: "rutik@gmail.com",
      mobile: "9876543210",
      campaign: "Instagram Ads",
      status: "Paused",
      checked: false,
    },
    {
      id: 3,
      date: "2025-08-20",
      name: "Jambwant Awhale",
      business: "SaaSify",
      email: "jam@gmail.com",
      mobile: "1122334455",
      campaign: "SEO + Content",
      status: "Active",
      checked: false,
    },
  ]);
  const [selectAll, setSelectAll] = useState(false);

  // Example: Add User Modal/Validation
  const handleAddUser = () => {
    // For demonstration: just check if "name" field exists (replace with actual form logic)
    const newUser = { name: "", email: "" }; // Suppose fields are empty
    if (!newUser.name || !newUser.email) {
      toast.error("Name and Email are required!");
      return;
    }
    // If validation passes
    setRows([...rows, { ...newUser, id: rows.length + 1, checked: false, status: "Active" }]);
    toast.success("User added successfully!");
  };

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
        (item) => new Date(item.date).toDateString() === yesterday.toDateString()
      );
    }

    if (filter === "30 Days") {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(today.getDate() - 30);
      filtered = filtered.filter((item) => new Date(item.date) >= thirtyDaysAgo);
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.business.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase()) ||
          item.mobile.includes(search) ||
          item.campaign.toLowerCase().includes(search.toLowerCase()) ||
          item.status.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredData = getFilteredData();

  return (
    <AdminBody
      content={
        <div className="min-h-screen text-white p-6">
          <Toaster position="top-right" reverseOrder={false} />
          {/* Header */}
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-blue-400">Users Dashboard</h1>
              <p className="text-gray-400">Manage your users and track campaigns</p>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:opacity-90 transition"
              onClick={handleAddUser} // Example Add User
            >
              <FaUserPlus /> Add User
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-400">Total Users</p>
                <p className="text-xl font-semibold">{rows.length}</p>
              </div>
              <div className="bg-blue-700 p-2 rounded-lg">
                <FaUserPlus />
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-green-400">Active Users</p>
                <p className="text-xl font-semibold">
                  {rows.filter((r) => r.status === "Active").length}
                </p>
              </div>
              <div className="bg-green-700 p-2 rounded-lg">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12l5 5L20 7" />
                </svg>
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-purple-400">Paused Users</p>
                <p className="text-xl font-semibold">
                  {rows.filter((r) => r.status !== "Active").length}
                </p>
              </div>
              <div className="bg-purple-700 p-2 rounded-lg">P</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-orange-400">Total Campaigns</p>
                <p className="text-xl font-semibold">{rows.length}</p>
              </div>
              <div className="bg-orange-700 p-2 rounded-lg">C</div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
            <div className="relative w-full md:w-2/3">
              <input
                type="text"
                placeholder="Search users by name, email, or business..."
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <FiSearch className="absolute top-2 right-3 text-gray-400" />
            </div>
            <div className="relative w-full md:w-1/3">
              <FiFilter
                className="cursor-pointer text-xl text-gray-300"
                onClick={() => setIsFilter(!isFilter)}
              />
              {isFilter && (
                <div className="absolute top-7 right-0 z-10 bg-gray-900 text-sm shadow-xl rounded-lg border border-gray-700">
                  <ul>
                    {["All", "Today", "Yesterday", "30 Days"].map((option) => (
                      <li
                        key={option}
                        onClick={() => {
                          setFilter(option);
                          setIsFilter(false);
                        }}
                        className={`px-4 py-2 text-gray-300 font-medium cursor-pointer border-b border-gray-800 hover:text-white hover:bg-gray-700 transition-all ${
                          filter === option ? "bg-gray-700" : ""
                        }`}
                      >
                        {option}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-700 shadow-lg shadow-black">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-4 py-2 text-sm">
                    <input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
                  </th>
                  <th className="px-4 py-2 text-sm">Name</th>
                  <th className="px-4 py-2 text-sm">Business</th>
                  <th className="px-4 py-2 text-sm">Email</th>
                  <th className="px-4 py-2 text-sm">Mobile</th>
                  <th className="px-4 py-2 text-sm">Campaign</th>
                  <th className="px-4 py-2 text-sm">Status</th>
                  <th className="px-4 py-2 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`border-b border-gray-700 hover:bg-gray-800 transition-all ${
                        row.checked ? "bg-gray-700/50" : ""
                      }`}
                    >
                      <td className="px-4 py-2 text-center">
                        <input
                          type="checkbox"
                          checked={row.checked}
                          onChange={() => handleRowCheck(row.id)}
                        />
                      </td>
                      <td className="px-4 py-2 text-sm flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
                          {row.name[0]}
                        </div>
                        <div>{row.name}</div>
                      </td>
                      <td className="px-4 py-2 text-sm">{row.business}</td>
                      <td className="px-4 py-2 text-sm">{row.email}</td>
                      <td className="px-4 py-2 text-sm">{row.mobile}</td>
                      <td className="px-4 py-2 text-sm">{row.campaign}</td>
                      <td className="px-4 py-2 text-sm">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            row.status === "Active" ? "bg-green-600 text-white" : "bg-gray-600 text-white"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-sm flex gap-2">
                        <button className="p-2 bg-blue-700 rounded hover:bg-blue-600" onClick={() => toast.success(`Viewing ${row.name}`)}>
                          <FaEye />
                        </button>
                        <button className="p-2 bg-purple-700 rounded hover:bg-purple-600" onClick={() => toast.success(`Editing ${row.name}`)}>
                          <FaEdit />
                        </button>
                        <button className="p-2 bg-red-700 rounded hover:bg-red-600" onClick={() => toast.success(`Deleted ${row.name}`)}>
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-3 text-gray-400">
                      No records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      }
    />
  );
};

export default Users;
