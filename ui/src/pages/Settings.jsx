import React, { useEffect, useState, useContext } from "react";
import Sidebar from "../Components/Sidebar";
import axios from "axios";
import { LogOut, User, ChevronRight, Dog, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { BreedContext } from "../context/BreedContext";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();
  const [breedlist, setbreedlist] = useState([]);
  const { selectedBreed, setSelectedBreed } = useContext(BreedContext);

  const GetData = async () => {
    try {
      const response = await axios.get("https://dog.ceo/api/breeds/list/all");
      const data = response.data;
      setbreedlist(Object.keys(data.message));
    } catch (error) {
      console.error("Error fetching breeds:", error);
    }
  };

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl">{/* Account Settings Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-300 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <User className="text-indigo-600" size={24} />
                Account
              </h2>
            </div>
            <div className="p-6">
              <Link to="/profile" className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
                    JD
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">My Profile</p>
                    <p className="text-sm text-gray-500">Go to Your Profile</p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" size={20}/>
              </Link>
            </div>
          </div>
          {/* Breed Preferences Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-300 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <Dog className="text-pink-600" size={24} />
                Preferences
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Favorite Dog Breed
                </label>
                <div className="relative">
                  <select className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-indigo-500 transition-all cursor-pointer"
                    onChange={(e) => setSelectedBreed(e.target.value)}
                    value={selectedBreed}
                  >
                    <option value="">Select a breed...</option>
                    {breedlist.map((breed, index) => (
                      <option key={index} value={breed}>
                        {" "}
                        {breed.charAt(0).toUpperCase() + breed.slice(1)}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <button
                disabled={!selectedBreed}
                className="w-full md:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                onClick={() => navigate("/dashboard")}
              >
                Save
              </button>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div    className = "mt-12 pt-8 border-t border-gray-300 max-w-6xl">
        <button onClick   = {() => navigate("/")} className = "h-16 w-44 flex items-center justify-center gap-2 border-2 border-red-600 text-red-600 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
          <LogOut size      = {20} /> Log Out
        </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
