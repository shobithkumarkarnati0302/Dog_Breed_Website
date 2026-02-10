import { useState, useEffect } from "react";
import { Info,Heart,Award,ArrowRight,Activity,ShieldCheck,Mars,Venus } from "lucide-react";
import axios from "axios";

const DogCard = ({ breed }) => {
  const [imageUrl, setImageUrl] = useState(null);
  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await axios.get("https://dog.ceo/api/breeds/image/random");
        setImageUrl(response.data.message);
      } catch (error) {
        console.error("Error fetching dog image:", error);
      }
    };
    fetchImage();
  }, []);

  const displayImage = imageUrl;

  const data = breed;

  const {name,description,life,male_weight,female_weight,hypoallergenic} = data.attributes;

  return (
    <div className="group relative bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col md:flex-row gap-6 overflow-hidden max-w-lg mx-auto h-[320px]">
      {/* Decorative Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

      {/* Content Section (Left) */}
      <div className="flex-1 flex flex-col justify-between p-2">
        <div className="mb-4">
          {/* Breed Name */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors">
              {name}
            </h3>
            {hypoallergenic && (
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck size={12} />
                Hypoallergenic
              </span>
            )}
          </div>

          {/* Age And Weight */}
          <div className="flex flex-col text-xs font-medium text-gray-500 mb-4">
            <div className="flex items-center gap-1 bg-gray-200 text-black px-2 py-1 rounded-lg">
              <Activity size={12} className="text-red-500" />
              {life.min} - {life.max} years
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 bg-gray-200 text-black px-2 py-1 rounded-lg">
                <Mars size={12} className="text-blue-900" />
                {female_weight.min} - {female_weight.max} kg
              </div>
              <div className="flex items-center gap-1 bg-gray-200 text-black px-2 py-1 rounded-lg">
                <Venus size={12} className="text-pink-600" />
                {male_weight.min} - {male_weight.max} kg
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed transition-all duration-300">
            {description}
          </p>
        </div>
      </div>

      {/* Image Section (Right) */}
      <div className="w-full md:w-48 h-48 md:h-auto flex-shrink-0 relative rounded-2xl overflow-hidden group-hover:shadow-md transition-shadow">
        <img
          src={displayImage}
          alt={name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
    </div>
  );
};

export default DogCard;
