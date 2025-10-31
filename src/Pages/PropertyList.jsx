// import React from 'react'
// import PropertiesDetail from './PropertiesDetail'
// import Properties from '../sections/Properties'

// const PropertyList = () => {
//   return (
//     <div>
//         <h1>Properties Deatil</h1>
//         <Properties/>
//     </div>
//   )
// }

// export default PropertyList

import React, { useState } from 'react'
import Properties from '../sections/Properties'
import { property } from '../components/export'
import { useLocation } from 'react-router-dom'

const PropertyList = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const locationFilter = searchParams.get("location")?.toLowerCase() || "";
  const categoryFilter = searchParams.get("category") || "" ;
  const typeFilter = searchParams.get("type") || "";


  const filteredProperties = property.filter((p)=>{
    const matchesLocation = locationFilter ? p.address ?.toLowerCase().includes(locationFilter) : true;

    const matchesCategory = categoryFilter ? p.category === categoryFilter : true;
    const matchestype = typeFilter ? p.type === typeFilter : true;
    return matchesLocation && matchesCategory && matchestype;
  })





  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentProperties = property.slice(indexOfFirstItem, indexOfLastItem)

  const totalPages = Math.ceil(property.length / itemsPerPage)

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  return (
    <div className="py-20 lg:w-[95%] m-auto px-6">
      <h1 className="text-3xl font-bold text-center mb-10">All Properties</h1>

      {/* Pass only paginated data */}
      <Properties propertyList={currentProperties} />

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-lg ${
            currentPage === 1
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-red-600 text-white hover:bg-red-700'
          }`}
        >
          Previous
        </button>

        <span className="font-semibold dark:text-white text-black">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-lg ${
            currentPage === totalPages
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default PropertyList
