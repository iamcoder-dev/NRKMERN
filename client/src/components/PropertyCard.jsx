
import { Link } from "react-router-dom";
import { MapPin, Heart, Star, Home } from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <Link
      to={`/property/${property._id}`}
      className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={property.image || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
          alt={property.title}
          className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      
        
        {/* Rating */}
        {property.rating && (
          <div className="absolute top-3 left-3 bg-amber-500 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center">
            <Star size={12} className="mr-1 fill-current" />
            <span>{property.rating}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price - Moved to top for emphasis */}
        <div className="text-blue-600 font-bold text-xl mb-2">
          ₹ {property.price.toLocaleString("en-IN")}
        </div>
        
        {/* Title */}
        <h2 className="font-bold text-lg mb-2 truncate group-hover:text-blue-600 transition-colors">
          {property.title}
        </h2>
        
        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin size={16} className="mr-2 flex-shrink-0" />
          <p className="text-sm truncate">{property.location}</p>
        </div>
        
        {/* Simple property  */}
        {property.type && (
          <div className="flex items-center text-gray-500 text-sm mb-3">
            <Home size={14} className="mr-2" />
            <span>{property.type}</span>
          </div>
        )}
        
        {/* View Details Button */}
        <div className="border-t border-gray-100 pt-3 mt-2">
          <button className="w-full py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}