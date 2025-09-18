import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 mt-20">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        Welcome to <span className="text-blue-600">NRK Builder & Broker</span>
      </h1>

      {/* Subtext */}
      <p className="text-base md:text-lg text-gray-700 mb-6 max-w-xl">
        Find your dream property easily with trusted builders and brokers.
      </p>

      {/* Call-to-action Button */}
      <Link
        to="/properties"
        className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg text-white font-medium shadow-md"
      >
        Browse Properties
      </Link>
    </div>
  );
}
