import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// SVG Icons

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 15l-4 6h10l-4-6-2.293-2.293a1 1 0 010-1.414L15 3z" />
  </svg>
);


const HeroSection = () => {
    const navigate  = useNavigate()
    const gotohome = ()=>{

  navigate('/Home')

}
  return (
    <section className="relative bg-gradient-to-br from-green-200 via-white to-emerald-300 flex items-center justify-center min-h-screen px-6 overflow-hidden">
      {/* Decorative Background Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-200/30 rounded-full blur-3xl"
      ></motion.div>

      <div className="container relative z-10 mx-auto max-w-6xl text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6"
        >
          Your Sanctuary for <span className="text-green-600">Authentic Healing</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Where ancient wisdom meets modern wellness — restoring your natural balance with personalized care, authentic therapies, and a holistic approach.
        </motion.p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 text-center mb-16">
          {[ 
            { icon: <UserIcon />, title: "Personalized Care", desc: "A tailored journey designed around your unique body constitution." },
            { icon: <LeafIcon />, title: "Authentic Therapies", desc: "Time-honored rituals to cleanse, nourish, and rejuvenate." },
            { icon: <SparklesIcon />, title: "Holistic Healing", desc: "We treat root causes, not just symptoms — for lasting wellness." }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-3 text-green-700">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <button
          onClick={()=>{gotohome()}}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          whileHover={{ scale: 1.1 }}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-10 rounded-full shadow-lg transition text-lg inline-block"
        >
          Book Your Consultation
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
