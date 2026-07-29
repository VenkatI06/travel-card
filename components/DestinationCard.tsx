import Image from "next/image";
import {
  FaStar,
  FaMapMarkerAlt,
  FaHeart,
  FaClock,
} from "react-icons/fa";

export default function DestinationCard() {
  return (
    <div className="group w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-cyan-200">

      {/* Image Section */}
      <div className="relative h-72 overflow-hidden">

        <Image
          src="/destination.jpg"
          alt="Maldives Escape"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Rating */}
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-white">
          <FaStar className="text-yellow-400" />
          <span className="text-sm font-semibold">4.9</span>
        </div>

        {/* Favourite Button */}
        <button className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white transition duration-300 hover:scale-110 hover:bg-red-500">
          <FaHeart />
        </button>

        {/* Badge */}
        <div className="absolute bottom-4 left-4 rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
          BEST SELLER
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaMapMarkerAlt className="text-red-500" />
          <span>North Male Atoll, Maldives</span>
        </div>

        {/* Title */}
        <h2 className="mt-3 text-3xl font-bold text-gray-800">
          Maldives Escape
        </h2>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Discover crystal-clear waters, luxurious overwater villas,
          breathtaking sunsets, and unforgettable island adventures.
        </p>

        {/* Details */}
        <div className="mt-5 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <FaClock className="text-cyan-500" />
            <span className="text-sm text-gray-600">
              5 Days / 4 Nights
            </span>
          </div>

          <div className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">
            Luxury Resort
          </div>

        </div>

        {/* Price + Button */}
        <div className="mt-6 flex items-end justify-between">

          <div>
            <p className="text-sm text-gray-400 line-through">
              $1299
            </p>

            <h3 className="text-4xl font-bold text-cyan-600">
              $899
            </h3>

            <p className="text-xs text-gray-500">
              per person
            </p>
          </div>

          <button className="group rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-300">

            <span className="flex items-center gap-2">
              Book Now

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </span>

          </button>

        </div>

      </div>

    </div>
  );
}