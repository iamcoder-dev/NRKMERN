import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import PropertyCard from "../components/PropertyCard";

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const locationHook = useLocation();

  const queryParams = new URLSearchParams(locationHook.search);
  const locationFilter = queryParams.get("location") || "";
  const priceFilter = queryParams.get("price") || "";

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/properties", {
        params: { location: locationFilter, price: priceFilter },
      })
      .then((res) => setProperties(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [locationFilter, priceFilter]);

  return (
    <div className="p-6">
      {loading ? (
        <p className="text-center text-gray-600">Loading properties...</p>
      ) : properties.length === 0 ? (
        <p className="text-center text-gray-500">
          No properties found for your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p) => (
            <PropertyCard key={p._id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}
