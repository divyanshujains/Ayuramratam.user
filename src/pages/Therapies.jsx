import React, { useState } from 'react';
import { Calendar, Clock, Leaf, Star, Play, Heart, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';

const Therapies = () => {
  const [feedbackModal, setFeedbackModal] = useState(null);
  const [progressModal, setProgressModal] = useState(false);
  const [ratings, setRatings] = useState({});
  const [feedback, setFeedback] = useState({});
  
  // Sample progress data (in real app, this would come from API)
  const [progressData, setProgressData] = useState([
    { therapyId: 1, therapyName: "Abhyanga", date: "2025-09-15", painLevel: 7, feedback: "Initial session, moderate pain" },
    { therapyId: 1, therapyName: "Abhyanga", date: "2025-09-17", painLevel: 5, feedback: "Feeling better, less stiffness" },
    { therapyId: 2, therapyName: "Shirodhara", date: "2025-09-19", painLevel: 6, feedback: "Very relaxing, headache reduced" },
    { therapyId: 3, therapyName: "Panchakarma", date: "2025-09-21", painLevel: 4, feedback: "Great detox experience" }
  ]);

  // Sample therapy data from different vendors
  const therapyVendors = [
    {
      vendorId: 1,
      vendorName: "Ayurvedic Wellness Center",
      vendorColor: "green",
      location: "Mumbai, Maharashtra",
      rating: 4.8,
      therapies: [
        {
          id: 1,
          name: "Abhyanga (Full Body Massage)",
          date: "2025-09-20",
          time: "10:00 AM - 11:00 AM",
          cost: 2500,
          instructions: [
            "Come 15 minutes early for preparation",
            "Wear comfortable clothes that can get oily",
            "Avoid heavy meals 2 hours before treatment",
            "Stay hydrated throughout the day"
          ]
        },
        {
          id: 2,
          name: "Shirodhara (Oil Pouring Therapy)",
          date: "2025-09-22",
          time: "2:00 PM - 3:00 PM", 
          cost: 3000,
          instructions: [
            "Remove all jewelry and accessories",
            "Inform about any scalp sensitivity",
            "Relax and avoid sudden movements",
            "Rest for 30 minutes after treatment"
          ]
        }
      ],
      yogaPlans: [
        { time: "6:00 AM - 6:15 AM", activity: "Morning Surya Namaskar (15 mins)" },
        { time: "7:00 AM - 7:20 AM", activity: "Hatha Yoga sequence (20 mins)" },
        { time: "6:00 PM - 6:10 PM", activity: "Meditation & Pranayama (10 mins)" },
        { time: "8:30 PM - 8:45 PM", activity: "Evening relaxation poses (15 mins)" }
      ],
      dietPlans: [
        { time: "6:30 AM", meal: "Warm water with honey & lemon at sunrise" },
        { time: "8:00 AM", meal: "Fresh fruit breakfast with nuts" },
        { time: "12:30 PM", meal: "Vegetarian lunch with ghee and spices" },
        { time: "4:00 PM", meal: "Herbal tea in evening" },
        { time: "7:00 PM", meal: "Light dinner before 7 PM" }
      ],
      postProcedure: [
        "Rest for 30-60 minutes after treatment",
        "Avoid cold water and beverages for 4 hours",
        "Take light, warm meals only",
        "Avoid strenuous physical activity for 24 hours",
        "Stay hydrated with room temperature water"
      ]
    },
    {
      vendorId: 2,
      vendorName: "Holistic Healing Center",
      vendorColor: "blue",
      location: "Pune, Maharashtra",
      rating: 4.6,
      therapies: [
        {
          id: 3,
          name: "Panchakarma Detox Package",
          date: "2025-09-25",
          time: "9:00 AM - 12:00 PM",
          cost: 5000,
          instructions: [
            "Follow pre-detox diet for 2 days",
            "Stay on empty stomach before treatment",
            "Bring a change of comfortable clothes",
            "Plan to rest for the entire day post-treatment"
          ]
        },
        {
          id: 4,
          name: "Nasya (Nasal Therapy)",
          date: "2025-09-28",
          time: "11:00 AM - 12:00 PM",
          cost: 1800,
          instructions: [
            "Clear nasal passages before arrival",
            "Avoid cold drinks 24 hours prior",
            "Bring tissues and comfort items",
            "Plan light activities post-treatment"
          ]
        }
      ],
      yogaPlans: [
        { time: "5:30 AM - 5:55 AM", activity: "Dynamic Vinyasa flow (25 mins)" },
        { time: "6:00 AM - 6:15 AM", activity: "Breath-focused Pranayama (15 mins)" },
        { time: "7:00 PM - 7:10 PM", activity: "Core strengthening poses (10 mins)" },
        { time: "9:00 PM - 9:20 PM", activity: "Restorative yoga before sleep (20 mins)" }
      ],
      dietPlans: [
        { time: "7:00 AM", meal: "Detox smoothie with greens in morning" },
        { time: "12:00 PM", meal: "Quinoa & vegetable bowl for lunch" },
        { time: "10:00 AM, 3:00 PM, 6:00 PM", meal: "Herbal detox teas throughout day" },
        { time: "1:00 PM", meal: "Raw salads with olive oil dressing" },
        { time: "6:30 PM", meal: "Steamed vegetables for dinner" }
      ],
      postProcedure: [
        "Complete rest for 2-3 hours post-treatment",
        "Avoid exposure to cold air or AC for 6 hours",
        "Follow liquid diet for first 4 hours",
        "No physical exercise for 48 hours",
        "Maintain silence and calm environment"
      ]
    }
  ];

  const getVendorColors = (color) => {
    const colorMap = {
      green: {
        bg: "from-green-50 to-white",
        border: "border-green-100",
        accent: "text-green-600",
        dot: "bg-green-500",
        button: "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
      },
      blue: {
        bg: "from-blue-50 to-white", 
        border: "border-blue-100",
        accent: "text-blue-600",
        dot: "bg-blue-500",
        button: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
      }
    };
    return colorMap[color] || colorMap.green;
  };
  const yogaVideos = [
    {
      id: 1,
      title: "Morning Surya Namaskar",
      duration: "15 mins",
      difficulty: "Beginner",
      thumbnail: "🌅",
      description: "Start your day with energizing sun salutations"
    },
    {
      id: 2,
      title: "Pranayama for Stress Relief",
      duration: "20 mins", 
      difficulty: "Intermediate",
      thumbnail: "🧘‍♀️",
      description: "Breathing exercises to calm mind and body"
    },
    {
      id: 3,
      title: "Evening Relaxation Yoga",
      duration: "25 mins",
      difficulty: "Beginner",
      thumbnail: "🌙",
      description: "Gentle poses for better sleep and relaxation"
    }
  ];

  const handleRating = (therapyId, rating) => {
    setRatings(prev => ({ ...prev, [therapyId]: rating }));
  };

  const handleFeedback = (therapyId) => {
    setFeedbackModal(therapyId);
  };

  const submitFeedback = (therapyId) => {
    const therapyName = therapyVendors
      .flatMap(vendor => vendor.therapies)
      .find(therapy => therapy.id === therapyId)?.name;
    
    // Add to progress data
    const newProgressEntry = {
      therapyId,
      therapyName,
      date: new Date().toISOString().split('T')[0],
      painLevel: ratings[therapyId] || 0,
      feedback: feedback[therapyId] || ''
    };
    
    setProgressData(prev => [...prev, newProgressEntry]);
    
    console.log('Feedback submitted for therapy:', therapyId, {
      rating: ratings[therapyId],
      feedback: feedback[therapyId]
    });
    
    setFeedbackModal(null);
    alert('✅ Thank you for your feedback!');
  };

  const calculateProgress = () => {
    if (progressData.length === 0) return { improvement: 0, trend: 'No data' };
    
    const sortedData = progressData.sort((a, b) => new Date(a.date) - new Date(b.date));
    const firstRating = sortedData[0]?.painLevel || 10;
    const lastRating = sortedData[sortedData.length - 1]?.painLevel || 10;
    
    const improvement = ((firstRating - lastRating) / firstRating * 100).toFixed(1);
    const trend = improvement > 0 ? 'Improving' : improvement < 0 ? 'Needs Attention' : 'Stable';
    
    return { improvement, trend };
  };

  const getProgressColor = (improvement) => {
    if (improvement > 30) return 'text-green-600';
    if (improvement > 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const renderStars = (therapyId, currentRating = 0) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
          <button
            key={star}
            onClick={() => handleRating(therapyId, star)}
            className={`w-6 h-6 rounded-full transition-all ${
              star <= currentRating
                ? 'bg-yellow-400 text-white'
                : 'bg-gray-200 hover:bg-yellow-200'
            }`}
          >
            <span className="text-xs font-bold">{star}</span>
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 ">
        <Navbar />  
      <div className="max-w-6xl mx-auto mt-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Your Therapy Schedule
          </h1>
          <p className="text-gray-600 text-lg">Track your healing journey with personalized treatments</p>
          
          {/* Progress Report Button */}
          <button
            onClick={() => setProgressModal(true)}
            className="mt-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center mx-auto"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            View Progress Report
          </button>
        </div>

        {/* Therapies Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-green-100 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <div className="w-3 h-8 bg-gradient-to-b from-green-500 to-amber-500 rounded-full mr-3"></div>
            Prescribed Therapies
          </h3>
          
        {/* Therapies by Vendors */}
        {therapyVendors.map((vendor) => {
          const colors = getVendorColors(vendor.vendorColor);
          return (
            <div key={vendor.vendorId} className="mb-8">
              {/* Vendor Header */}
              <div className={`bg-gradient-to-r ${colors.bg} ${colors.border} border rounded-2xl p-6 mb-6`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{vendor.vendorName}</h4>
                    <p className="text-gray-600 mb-1">📍 {vendor.location}</p>
                    <div className="flex items-center">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-gray-700 ml-1">{vendor.rating} Rating</span>
                    </div>
                  </div>
                  <div className={`w-16 h-16 bg-gradient-to-br ${colors.button} rounded-full flex items-center justify-center`}>
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Therapies Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {vendor.therapies.map((therapy) => (
                  <div key={therapy.id} className={`bg-gradient-to-br ${colors.bg} border-2 ${colors.border} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">{therapy.name}</h4>
                        <div className="flex items-center text-gray-600 mb-2">
                          <Calendar size={16} className={`mr-2 ${colors.accent}`} />
                          <span className="text-sm">{therapy.date}</span>
                        </div>
                        <div className="flex items-center text-gray-600 mb-4">
                          <Clock size={16} className={`mr-2 ${colors.accent}`} />
                          <span className="text-sm">{therapy.time}</span>
                        </div>
                      </div>
                      <Leaf className={`w-8 h-8 ${colors.accent} group-hover:scale-110 transition-transform`} />
                    </div>

                    {/* Instructions */}
                    <div className="mb-4">
                      <p className="font-semibold text-gray-700 mb-3">Pre-Treatment Instructions:</p>
                      <ul className="space-y-2">
                        {therapy.instructions.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <div className={`w-2 h-2 ${colors.dot} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                            <span className="text-gray-600 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Post-Procedure Instructions */}
                    <div className="mb-4">
                      <p className="font-semibold text-gray-700 mb-3">Post-Procedure Care:</p>
                      <ul className="space-y-2">
                        {vendor.postProcedure.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <div className={`w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                            <span className="text-gray-600 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cost */}
                    <div className={`w-full px-4 py-2 flex items-center justify-between bg-gradient-to-r ${colors.bg} rounded-lg shadow-sm border ${colors.border} text-gray-700 font-medium text-md mb-4`}>
                      <span>Cost:</span>
                      <span className={`${colors.accent} font-bold`}>₹{therapy.cost}</span>
                    </div>

                    {/* Pain Rating */}
                    <div className="mb-4">
                      <p className="font-semibold text-gray-700 mb-2">Rate your pain level (0-10):</p>
                      {renderStars(therapy.id, ratings[therapy.id] || 0)}
                      {ratings[therapy.id] && (
                        <p className="text-sm text-gray-600 mt-1">Current rating: {ratings[therapy.id]}/10</p>
                      )}
                    </div>

                    {/* Feedback Button */}
                    <button
                      onClick={() => handleFeedback(therapy.id)}
                      className={`w-full px-4 py-3 bg-gradient-to-r ${colors.button} text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center`}
                    >
                      <MessageCircle size={18} className="mr-2" />
                      Give Feedback
                    </button>
                  </div>
                ))}
              </div>

              {/* Vendor-Specific Yoga & Diet Plans */}
              <div className={`bg-gradient-to-br ${colors.bg} ${colors.border} border rounded-2xl p-6`}>
                <h5 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <div className={`w-2 h-6 bg-gradient-to-b from-${vendor.vendorColor}-500 to-amber-500 rounded-full mr-3`}></div>
                  {vendor.vendorName} - Yoga & Diet Plans
                </h5>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Vendor Yoga Plans */}
                  <div className={`bg-gradient-to-br ${colors.bg} ${colors.border} border rounded-xl p-4`}>
                    <h6 className={`text-lg font-semibold ${colors.accent} mb-3`}>🧘 Yoga Schedule</h6>
                    <ul className="space-y-3">
                      {vendor.yogaPlans.map((plan, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className={`w-2 h-2 ${colors.dot} rounded-full mt-2 mr-3`}></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-gray-700 text-sm font-medium">{plan.activity}</span>
                            </div>
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                              🕐 {plan.time}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Vendor Diet Plans */}
                  <div className="bg-gradient-to-br from-amber-50 to-white border border-amber-100 rounded-xl p-4">
                    <h6 className="text-lg font-semibold text-amber-700 mb-3">🥗 Diet Schedule</h6>
                    <ul className="space-y-3">
                      {vendor.dietPlans.map((plan, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3"></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-gray-700 text-sm font-medium">{plan.meal}</span>
                            </div>
                            <span className="text-xs text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
                              🕐 {plan.time}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        </div>



        {/* Yoga Videos Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-green-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <div className="w-3 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-3"></div>
            Recommended Yoga Videos
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yogaVideos.map((video) => (
              <div key={video.id} className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-3">{video.thumbnail}</div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{video.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{video.description}</p>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                    {video.duration}
                  </span>
                  <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-medium">
                    {video.difficulty}
                  </span>
                </div>

                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center">
                  <Play size={18} className="mr-2" />
                  Watch Video
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Report Modal */}
        {progressModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Your Therapy Progress Report</h3>
                <button
                  onClick={() => setProgressModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Progress Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Total Sessions</h4>
                  <p className="text-3xl font-bold text-blue-600">{progressData.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                  <h4 className="text-lg font-semibold text-green-800 mb-2">Pain Improvement</h4>
                  <p className={`text-3xl font-bold ${getProgressColor(calculateProgress().improvement)}`}>
                    {calculateProgress().improvement > 0 ? '+' : ''}{calculateProgress().improvement}%
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                  <h4 className="text-lg font-semibold text-purple-800 mb-2">Overall Trend</h4>
                  <p className={`text-xl font-bold ${getProgressColor(calculateProgress().improvement)}`}>
                    {calculateProgress().trend}
                  </p>
                </div>
              </div>

              {/* Progress Chart Visual */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Pain Level Progression</h4>
                {progressData.length === 0 ? (
                  <div className="bg-gray-50 rounded-xl p-8 text-center">
                    <p className="text-gray-500">No progress data available yet. Complete therapy sessions to see your progress chart.</p>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-end space-x-2 h-48 min-h-[200px]">
                      {progressData.map((entry, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center min-w-[40px]">
                          <div 
                            className="bg-gradient-to-t from-red-400 to-yellow-400 rounded-t-lg mb-2 transition-all hover:opacity-80 hover:scale-105 cursor-pointer"
                            style={{ 
                              height: `${Math.max((entry.painLevel / 10) * 100, 5)}%`,
                              minHeight: '20px',
                              width: '100%'
                            }}
                            title={`Pain Level: ${entry.painLevel}/10 on ${entry.date}`}
                          ></div>
                          <span className="text-xs text-gray-600 text-center">
                            {entry.date.split('-')[2]}/{entry.date.split('-')[1]}
                          </span>
                          <span className="text-xs font-semibold text-red-600">{entry.painLevel}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>Pain Level: 0 (No Pain)</span>
                      <span>10 (Severe Pain)</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Detailed Progress Table */}
              <div className="overflow-x-auto">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Session Details</h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Therapy</th>
                      <th className="border border-gray-300 px-4 py-2 text-center">Pain Level</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Feedback</th>
                    </tr>
                  </thead>
                  <tbody>
                    {progressData.sort((a, b) => new Date(b.date) - new Date(a.date)).map((entry, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2">{entry.date}</td>
                        <td className="border border-gray-300 px-4 py-2 font-medium">{entry.therapyName}</td>
                        <td className="border border-gray-300 px-4 py-2 text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                            entry.painLevel <= 3 ? 'bg-green-100 text-green-800' :
                            entry.painLevel <= 6 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {entry.painLevel}/10
                          </span>
                        </td>
                        <td className="border border-gray-300 px-4 py-2 text-sm">{entry.feedback}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Recommendations */}
              <div className="mt-6 bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-4">
                <h4 className="text-lg font-semibold text-amber-800 mb-3">💡 Recommendations</h4>
                <ul className="space-y-2">
                  {calculateProgress().improvement > 20 && (
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">Excellent progress! Continue current therapy plan.</span>
                    </li>
                  )}
                  {calculateProgress().improvement < 0 && (
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">⚠</span>
                      <span className="text-gray-700">Consider discussing alternative therapies with your doctor.</span>
                    </li>
                  )}
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">💬</span>
                    <span className="text-gray-700">Regular feedback helps optimize your treatment plan.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setProgressModal(false)}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-lg transition-all"
                >
                  Close Report
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Modal */}
        {feedbackModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Share Your Experience</h3>
              
              <div className="mb-4">
                <p className="text-gray-700 mb-2">How was your pain level? (0-10)</p>
                {renderStars(feedbackModal, ratings[feedbackModal] || 0)}
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Additional Comments:</label>
                <textarea
                  value={feedback[feedbackModal] || ''}
                  onChange={(e) => setFeedback(prev => ({ ...prev, [feedbackModal]: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                  rows="4"
                  placeholder="Share your experience, any side effects, or suggestions..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setFeedbackModal(null)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => submitFeedback(feedbackModal)}
                  className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Therapies;