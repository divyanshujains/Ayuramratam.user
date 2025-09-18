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
      image: "https://images.unsplash.com/photo-1696841212541-449ca29397cc?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Swasthya Ayurvedic Panchakarma",
      address: "22 Wellness Street, Kolar Road, Bhopal",
      email: "info@swasthyaayurveda.com",
      diceCode: "DICE24680",
      rating: 4.2,
      distance: "5.8 km",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      name: "Anandam Panchakarma & Yoga",
      address: "88 Harmony Avenue, MP Nagar, Bhopal",
      email: "anandamcare@gmail.com",
      diceCode: "DICE13579",
      rating: 4.8,
      distance: "3.5 km",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      name: "Prakruti Panchakarma Chikitsalay",
      address: "14 Ayurveda Marg, TT Nagar, Bhopal",
      email: "prakrutiayurveda@yahoo.com",
      diceCode: "DICE98765",
      rating: 4.6,
      distance: "6.2 km",
      image: "https://plus.unsplash.com/premium_vector-1721306577889-f0590660074c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
