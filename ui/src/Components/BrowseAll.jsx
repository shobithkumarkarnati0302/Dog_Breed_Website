import React, { useEffect, useState } from "react";
import axios from "axios";
import DogCard from "./DogCard";

const BrowseAll = () => {
  const [breeds, setBreeds] = useState([]);

  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        const response = await axios.get("https://dogapi.dog/api/v2/breeds");
        setBreeds(response.data.data);
      } catch (error) {
        console.error("Error fetching breeds:", error);
      }
    };
    fetchBreeds();
  }, []);

  return (
    <div className="animate-fade-in-up">
      <div className="mb-8">
        <div className="mb-8 bg-indigo-600 inline-flex items-center gap-3 px-5 py-2.5 rounded-full shadow-sm border border-gray-100">
          <span className=" text-white font-semibold text-lg">
            All Dog Breeds
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          {Array.isArray(breeds) &&
            breeds.map((breed) => <DogCard key={breed.id} breed={breed} />)}
        </div>
      </div>
    </div>
  );
};

export default BrowseAll;
