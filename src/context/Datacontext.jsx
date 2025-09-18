import React, { createContext, useState } from 'react'

// ✅ Create context
export const dataContext = createContext()

const Datacontext = ({ children }) => {
  const [panchakarmaCenters, setpanchakarmaCenters] = useState([
    {
      id: 1,
      name: "Ayush Panchakarma Wellness",
      address: "123 Green Lane, Arera Colony, Bhopal",
      email: "contact@ayushpanchakarma.com",
      diceCode: "DICE12345",
      rating: 4.7,
      distance: "2.3 km",
      image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      name: "Niramay Panchakarma Center",
      address: "56 Lake View Road, Shamla Hills, Bhopal",
      email: "niramaycenter@gmail.com",
      diceCode: "DICE67890",
      rating: 4.5,
      distance: "4.1 km",
      image: "https://images.pexels.com/photos/6620920/pexels-photo-6620920.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 3,
      name: "Swasthya Ayurvedic Panchakarma",
      address: "22 Wellness Street, Kolar Road, Bhopal",
      email: "info@swasthyaayurveda.com",
      diceCode: "DICE24680",
      rating: 4.2,
      distance: "5.8 km",
      image: "https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 4,
      name: "Anandam Panchakarma & Yoga",
      address: "88 Harmony Avenue, MP Nagar, Bhopal",
      email: "anandamcare@gmail.com",
      diceCode: "DICE13579",
      rating: 4.8,
      distance: "3.5 km",
      image: "https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 5,
      name: "Prakruti Panchakarma Chikitsalay",
      address: "14 Ayurveda Marg, TT Nagar, Bhopal",
      email: "prakrutiayurveda@yahoo.com",
      diceCode: "DICE98765",
      rating: 4.6,
      distance: "6.2 km",
      image: "https://images.pexels.com/photos/6620922/pexels-photo-6620922.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ])

  return (
    // ✅ Use dataContext.Provider, not Datacontext.Provider
    <dataContext.Provider value={{ panchakarmaCenters, setpanchakarmaCenters }}>
      {children}
    </dataContext.Provider>
  )
}

export default Datacontext
