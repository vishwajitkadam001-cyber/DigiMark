import { useState } from "react";
import AdminBody from "../../../Component/Admin/AdminBody";
import { FaAngleDown, FaPlus, FaFileAlt } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import { MdOutlineArrowBack } from "react-icons/md";
import { Link } from "react-router-dom";

const AddBusiness = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const toggleDropdown = () => setIsOpen(!isOpen);

  const options = [
    "Fire Detection System",
    "Ultrasonic Sensor",
    "Arduino Uno",
    "Cable",
    "Wires",
    "PCB",
  ];

  const handleSelect = (item) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((i) => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const removeItem = (item) => {
    setSelectedItems(selectedItems.filter((i) => i !== item));
  };

  const [files, setFiles] = useState([]);
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const newFiles = selectedFiles.map((file) => {
      let type = "other";
      if (file.type.startsWith("image")) type = "image";
      else if (file.type.startsWith("video")) type = "video";

      return {
        id: Math.random().toString(36).substr(2, 9),
        file,
        type,
        name: file.name,
        preview: URL.createObjectURL(file),
      };
    });
    setFiles((prev) => [...prev, ...newFiles]);
    e.target.value = null;
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <AdminBody
      content={
        <div className="page-wrapper w-full text-white mb-3">
          <div className="card-header flex justify-between items-center mb-2.5">
            <h4 className="text-lg font-normal">Business Registration Form</h4>
          </div>
          <form>
            {/* ========== Section 1 ========== */}
            <div className="card-body bg-gray-900 p-4 rounded mb-5 border border-blue-900">
              <div className="grid grid-cols-6 gap-7 font-normal">
                <div className="col-span-6 flex flex-col gap-2">
                  <label htmlFor="customerName">Customer Name</label>
                  <input
                    type="text"
                    id="customerName"
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Full Name"
                  />
                </div>

                <div className="col-span-6 md:col-span-3 flex flex-col gap-2">
                  <label htmlFor="companyName">Company Name</label>
                  <input
                    type="text"
                    id="companyName"
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Company Name"
                  />
                </div>

                <div className="col-span-6 md:col-span-3 flex flex-col gap-2">
                  <label htmlFor="phoneNumber">Phone Number</label>
                  <input
                    type="text"
                    id="phoneNumber"
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Phone Number"
                  />
                </div>

                <div className="col-span-6 md:col-span-3 flex flex-col gap-2">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Email"
                  />
                </div>

                <div className="col-span-6 md:col-span-3 flex flex-col gap-2">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Password"
                  />
                </div>

                <div className="col-span-6 flex flex-col gap-2">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    rows={3}
                    className="text-slate-300 placeholder:text-slate-500 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                    placeholder="Enter Address"
                  ></textarea>
                </div>

                <div className="col-span-6 md:col-span-3 flex flex-col gap-2">
                  <label htmlFor="registrationDate">Date of Registration</label>
                  <input
                    type="date"
                    id="registrationDate"
                    className="text-slate-300 outline-none text-sm rounded py-2 px-3.5 
                               bg-slate-800 border border-blue-900 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 justify-start mt-4">
              <Link
                to={"#"}
                className="py-1.5 px-4 bg-gray-700 hover:bg-gray-800 rounded-md text-sm flex gap-2 items-center"
              >
                <MdOutlineArrowBack /> Back
              </Link>
              <Link
                to={"#"}
                className="p-1.5 px-4 bg-green-700 hover:bg-green-800 rounded-md text-sm flex gap-2 items-center"
              >
                <FaPlus /> Add Kits
              </Link>
              <Link
                to={"#"}
                className="py-2 px-5 bg-green-700 hover:bg-green-800 rounded-md text-sm flex gap-2 items-center"
              >
                Submit
              </Link>
              <button
                type="reset"
                className="py-2 px-5 bg-red-700 hover:bg-red-800 rounded-md text-sm flex gap-2 items-center"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      }
    />
  );
};

export default AddBusiness;
