import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { dataContext } from "../context/Datacontext";
import { Link } from "react-router-dom";

const AllCenters = () => {
  const { panchakarmaCenters } = useContext(dataContext);


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2   lg:grid-cols-3 gap-6 p-6">
      {panchakarmaCenters.map((center) => (
        <div
          key={center.id}
          className="bg-white shadow-2xl  rounded-2xl p-4 cursor-pointer hover:shadow-xl transition"
        >
          <img
            src={center.image}
            alt={center.name}
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="text-lg font-bold">{center.name}</h2>
          <p className="text-sm text-gray-600">{center.address}</p>
          <p className="text-sm">⭐ {center.rating} | 📍 {center.distance}</p>
             <p className="text-sm text-gray-600 mt-2 font-semibold">{center.diceCode}</p>
          <div className="w-full h-10 flex items-center justify-center rounded-md bg-green-600 font-semibold mt-4 ">
            <Link className="w-full text-center text-white   " to={'/centerdetails'}  >View details and book</Link>
          </div>
        
        </div>
        
      ))}
    </div>
  );
};

export default AllCenters;
