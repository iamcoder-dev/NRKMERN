import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/api/properties/${id}`)
      .then((res) => setProperty(res.data))
      .catch(() => setError("Failed to load property details."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-6 text-center">Loading property...</p>;
  if (error) return <p className="p-6 text-center text-red-600">{error}</p>;
  if (!property) return <p className="p-6 text-center">Property not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
      {/* Image */}
      <img
        src={property.image || "https://via.placeholder.com/600"}
        alt={property.title}
        className="w-full h-72 object-cover rounded-lg"
      />

      {/* Title & Price */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold">{property.title}</h1>
        <p className="text-blue-600 font-semibold text-lg sm:text-xl mt-2 sm:mt-0">
          ₹ {property.price.toLocaleString("en-IN")}
        </p>
      </div>

      {/* Location */}
      <p className="text-gray-600 mt-1">{property.location}</p>

      {/* Description */}
      <p className="mt-4 leading-relaxed text-gray-700">
        {property.description || "No description available."}
      </p>

      {/* Extra Info (Optional Future Expansion) */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
        <p><span className="font-semibold">Property Type:</span> {property.type || "N/A"}</p>
        <p><span className="font-semibold">Size:</span> {property.size || "N/A"} sq ft</p>
        <p><span className="font-semibold">Listed On:</span> {property.createdAt ? new Date(property.createdAt).toLocaleDateString() : "N/A"}</p>
      </div>
    </div>
  );
}
