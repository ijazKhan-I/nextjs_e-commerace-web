export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Loading Products...</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-2xl shadow-md overflow-hidden animate-pulse"
          >
            {/* Image Placeholder */}
            <div className="w-full h-52 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-gradient-x"></div>

            {/* Text placeholders */}
            <div className="p-4 space-y-3">
              <div className="h-5 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>

              {/* Price & button placeholders */}
              <div className="flex justify-between items-center mt-4">
                <div className="h-6 w-16 bg-gray-300 rounded"></div>
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Optional center spinner */}
      <div className="flex justify-center mt-6">
        <div className="w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    </div>
  );
}