import React, { useState } from 'react';
import { Play, Clock, User, Heart, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';


const Yogavideo = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const recommendedVideos = [
    {
      id: 1,
      title: "Surya Namaskar - Sun Salutation",
      duration: "12 mins",
      difficulty: "Beginner",
      description: "Complete 12-step sequence to energize your body and mind",
      doctorNote: "Recommended for morning routine and overall flexibility",
      thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1220&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      benefits: ["Improves flexibility", "Boosts energy", "Reduces stress"]
    },
 
  
  ];

  const playVideo = (video) => {
    setSelectedVideo(video);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 max-w-7xl">
        {/* Header Section */}
        <div className="bg-white shadow-sm border-b rounded-lg mb-6 sm:mb-8 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">Your Yoga Prescription</h1>
            
            </div>
          </div>
        </div>

   

        {/* Recommended Videos Grid */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Recommended Videos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {recommendedVideos.map((video) => (
              <Link
                key={video.id} 
                className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                  selectedVideo?.id === video.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => playVideo(video)}
              >
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                     <img
  src={video.thumbnail}
  alt={video.title}
  className="w-48 h-32 rounded-lg"
/>
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <button className="bg-white bg-opacity-90 p-2 sm:p-3 rounded-full">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
                    </button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                    {video.duration}
                  </div>
                </div>
                
                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">{video.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 leading-relaxed">{video.description}</p>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {video.difficulty}
                    </span>
                    <div className="flex items-center gap-1 text-blue-600">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="text-xs sm:text-sm">{video.duration}</span>
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <p className="text-xs text-amber-600 font-medium leading-relaxed">
                      📋 {video.doctorNote}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

     

     
      </div>
    </div>
  );
};

export default Yogavideo;