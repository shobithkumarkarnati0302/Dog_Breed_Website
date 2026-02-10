import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { BreedContext } from "../context/BreedContext";
import { Dog, RefreshCw, List } from "lucide-react";
import { Link } from "react-router-dom";
import BrowseAll from "./BrowseAll";

const Home = () => {
  const { selectedBreed } = useContext(BreedContext);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showBrowseAll, setShowBrowseAll] = useState(false);

  const GetData = async () => {
    if (!selectedBreed) return;
    setLoading(true);
    try {
      const response = await axios.get(`https://dog.ceo/api/breed/${selectedBreed}/images/random/12`);
      const data = response.data;
      setImages(data.message);
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedBreed) {
      setShowBrowseAll(false);
      GetData();
    }
  }, [selectedBreed]);

  // Capitalize breed name for display safely
  const displayBreed = selectedBreed ? selectedBreed.charAt(0).toUpperCase() + selectedBreed.slice(1) : "";

  return (
    <div className="flex-1 bg-gray-50 min-h-screen p-8 md:p-12 overflow-y-auto w-full">
      {/* Header Section */}
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Dashboard
          </h1>
        </div>

        {selectedBreed && (
          <div className="flex gap-3">
            <button
              onClick={GetData}
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-2xl hover:shadow-lg hover:from-indigo-700 hover:to-pink-700 transition-all shadow-md active:scale-95 disabled:opacity-70 group"
            >
              <RefreshCw
                size={20}
                className={`transition-transform duration-500 ${loading ? "animate-spin" : "group-hover:rotate-180"}`}
              />
              <span className="hidden md:inline">Refresh</span>
            </button>
          </div>
        )}
      </header>

      {!selectedBreed ? (
        showBrowseAll ? (
          <BrowseAll />
        ) : (
          // if No Breed Selected
          <div className="flex flex-col items-center justify-center h-[50vh] text-center p-12 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
            <div className="h-24 w-24 bg-gradient-to-tr from-indigo-100 to-purple-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <Dog size={48} className="text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3"> No Breed Selected</h2>
            <p className="text-gray-500 max-w-md mb-8 text-lg"> Go to settings to pick your favorite breed or Browse all available breeds.</p>
            <div className="flex gap-4">
              <Link to="/settings" className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1">
                Go to Settings
              </Link>
              <p className="text-gray-500 px-8 py-4">or</p>
              <button onClick={() => setShowBrowseAll(true)} className="px-8 py-4 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm hover:shadow-md flex items-center gap-2">
                <List size={20} />
                Browse All
              </button>
            </div>
          </div>
        )
      ) : (
        // if Breed Selected
        <div className="animate-fade-in-up">
          {/* Breed Title Badge */}
          <div className="mb-8 bg-indigo-600 inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-sm border border-gray-100">
            <span className=" text-white font-semibold text-lg">
              {displayBreed}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {images.map((img, index) => (
              <div key={index} className="group relative aspect-square bg-white rounded-3xl p-3 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img src={img} alt={`${displayBreed} dog`} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 pointer-events-none">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white text-sm font-medium bg-black/30 backdrop-blur-md px-3 py-1 rounded-lg inline-block">#{index + 1}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
