import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import { User,Edit,Star,Heart,Calendar,MapPin,Settings,LogOut} from "lucide-react";
import { Link } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState({
    name    : "xyz",
    email   : "xyz@gmail.com",
    location: "Hyderabad",
    avatar  : "https://plus.unsplash.com/premium_vector-1683141132250-12daa3bd85cf?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);
  const [selectedFile, setSelectedFile] = useState(null);

  // Load profile data from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      try {
        const Profile = JSON.parse(savedProfile);
        setUser(Profile);
        setEditForm(Profile);
      } catch (error) {
        console.error("Error parsing saved profile:", error);
      }
    }
  }, []);

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSave = async () => {
    let newAvatar = user.avatar;

    if (selectedFile) {
      try {
        newAvatar = await convertToBase64(selectedFile);
      } catch (error) {
        console.error("Error converting image to base64:", error);
        return;
      }
    }

    const updatedProfile = {
      ...editForm,
      avatar: newAvatar,
    };

    // Save to localStorage
    localStorage.setItem("userProfile", JSON.stringify(updatedProfile));

    // Update state
    setUser(updatedProfile);
    setIsEditing(false);
    setSelectedFile(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(user);
    setSelectedFile(null);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          {/* Enhanced Profile Header Card */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-indigo-100/50 border border-gray-500 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
            {/* Subtle Decorative Background Gradient */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none"></div>

            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 z-10 w-full justify-between px-4">
              {/* Specialized Avatar Container */}
              <div className="relative group flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-[2rem] blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
                  <img src={ selectedFile ? URL.createObjectURL(selectedFile) : user.avatar} alt={user.name}
                    className="relative w-48 h-48 md:w-64 md:h-64 rounded-[2rem] object-cover border-4 border-white shadow-sm"
                  />
                </div>
                {isEditing && (
                  <label className="cursor-pointer bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium flex items-center gap-2">
                    <Edit size={16} />
                    Change Photo
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange}/>
                  </label>
                )}
              </div>

              {/* User Details */}
              <div className="flex-1 text-center md:text-left pt-2 px-4">
                {isEditing ? (
                  <div className="flex flex-col gap-4 w-full max-w-md mx-auto md:mx-0">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name
                      </label>
                      <input type="text" name="name" value={editForm.name} onChange={handleEditChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input type="email" name="email" value={editForm.email} onChange={handleEditChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Location
                      </label>
                      <input type="text" name="location" value={editForm.location} onChange={handleEditChange} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"/>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-16">
                    <div className="flex flex-col">
                      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2"> {user.name}</h1>
                      <p className="text-gray-500 text-sm font-medium"> {user.email}</p>
                    </div>
                    <div className="flex gap-1">
                      <MapPin size={18} />
                      <p className="text-gray-500 text-sm font-medium"> {user.location}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Edit & Settings Buttons */}
              <div className="flex flex-col gap-3 w-full md:w-auto min-w-[160px]">
                {isEditing ? (
                  <>
                    <button onClick={handleSave} className="w-full px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transform active:scale-95"> <span>Save Changes</span>
                    </button>
                    <button onClick={handleCancel} className="w-full px-6 py-3.5 bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"> <span>Cancel</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setIsEditing(true)} className="w-full px-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-gray-200 flex items-center justify-center gap-2 transform active:scale-95"> <Edit size={18} />
                      <span>Edit Profile</span>
                    </button>
                    <Link to="/settings" className="w-full">
                      <button className="w-full px-6 py-3.5 bg-white border border-gray-500 hover:border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"> <Settings size={18} />
                        <span>Settings</span>
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
