import React, { useState } from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Star, 
  Navigation,
  Award,
  Users,
  Calendar,
  Shield,
  Heart,
  Leaf,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Detailscenter = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('about');

  // Sample center data - replace with your actual data
  const centerData = {
    id: 1,
    name: "Ayurveda Wellness Center",
    tagline: "Traditional Healing, Modern Comfort",
    address: "123 Wellness Street, New Market, Bhopal, Madhya Pradesh 462001",
    email: "info@ayurvedawellness.com",
    phone: "+91 98765 43210",
    website: "www.ayurvedawellness.com",
    rating: 4.8,
    reviewsCount: 245,
    established: 2015,
    verified: true,
    distance: "2.5 km away",
    timing: {
      weekdays: "9:00 AM - 6:00 PM",
      weekends: "8:00 AM - 5:00 PM",
      closed: "Sundays"
    },
    images: [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
    ],
    videos: [
      {
        thumbnail: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
        title: "Virtual Tour of Our Center"
      },
      {
        thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        title: "Panchakarma Treatment Process"
      }
    ],
    about: {
      description: "Ayurveda Wellness Center is a premier destination for authentic Panchakarma treatments in Bhopal. With over 8 years of experience, we combine traditional Ayurvedic wisdom with modern wellness practices to provide holistic healing solutions. Our center is led by certified Ayurvedic practitioners and offers personalized treatment plans for each individual.",
      mission: "To restore balance and harmony in your life through authentic Ayurvedic treatments and personalized wellness programs.",
      specialties: ["Panchakarma Detox", "Stress Management", "Chronic Pain Relief", "Digestive Disorders", "Skin Treatments"]
    },
    services: [
      {
        category: "Core Panchakarma Treatments",
        treatments: [
          { name: "Vamana (Therapeutic Vomiting)", duration: "3-5 days", price: "₹15,000" },
          { name: "Virechana (Purgation)", duration: "3-5 days", price: "₹12,000" },
          { name: "Basti (Medicated Enema)", duration: "7-15 days", price: "₹18,000" },
          { name: "Nasya (Nasal Administration)", duration: "5-7 days", price: "₹8,000" },
          { name: "Raktamokshana (Bloodletting)", duration: "1-3 days", price: "₹5,000" }
        ]
      },
      {
        category: "Massage & Body Therapies",
        treatments: [
          { name: "Abhyanga (Full Body Massage)", duration: "60 mins", price: "₹2,500" },
          { name: "Shirodhara (Oil Pouring)", duration: "45 mins", price: "₹3,000" },
          { name: "Pizhichil (Oil Bath)", duration: "90 mins", price: "₹4,500" },
          { name: "Udvartana (Herbal Scrub)", duration: "60 mins", price: "₹2,800" }
        ]
      },
      {
        category: "Specialized Treatments",
        treatments: [
          { name: "Karna Purana (Ear Treatment)", duration: "30 mins", price: "₹1,500" },
          { name: "Netra Tarpana (Eye Treatment)", duration: "45 mins", price: "₹2,200" },
          { name: "Akshi Tarpana (Eye Rejuvenation)", duration: "60 mins", price: "₹3,500" }
        ]
      }
    ],
    facilities: [
      "Air Conditioned Treatment Rooms",
      "Steam Bath Facilities",
      "Herbal Medicine Preparation Lab",
      "Meditation & Yoga Hall",
      "Consultation Rooms",
      "Comfortable Waiting Area",
      "Parking Available",
      "Free WiFi"
    ],
    doctors: [
      {
        name: "Dr. Priya Sharma",
        qualification: "BAMS, MD (Panchakarma)",
        experience: "12 years",
        specialization: "Panchakarma & Detox Therapies"
      },
      {
        name: "Dr. Rajesh Kumar",
        qualification: "BAMS, PG Dip (Yoga)",
        experience: "8 years",
        specialization: "Stress Management & Lifestyle Disorders"
      }
    ],
    certifications: ["ISO 9001:2015", "NABH Accredited", "Ayush Ministry Approved"]
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => 
      prev === centerData.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => 
      prev === 0 ? centerData.images.length - 1 : prev - 1
    );
  };

  const tabs = [
    { id: 'about', label: 'About', icon: Heart },
    { id: 'services', label: 'Services', icon: Leaf },
    { id: 'facilities', label: 'Facilities', icon: Shield },
    { id: 'doctors', label: 'Our Doctors', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <Navbar />
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        {/* Image Carousel */}
        <div className="relative h-full">
          <img
            src={centerData.images[activeImageIndex]}
            alt={centerData.name}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {centerData.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl md:text-5xl font-bold">{centerData.name}</h1>
              {centerData.verified && (
                <div className="bg-green-600 rounded-full p-1">
                  <CheckCircle className="w-6 h-6" />
                </div>
              )}
            </div>
            <p className="text-xl opacity-90 mb-4">{centerData.tagline}</p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{centerData.rating}</span>
                <span className="opacity-75">({centerData.reviewsCount} reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>Established {centerData.established}</span>
              </div>
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5" />
                <span>{centerData.distance}</span>
                
              </div>
              <h4>Dicecode:DICE12345</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Bar */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin className="w-5 h-5 text-green-600" />
                <span className="text-sm">{centerData.address}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Phone className="w-5 h-5 text-green-600" />
                <span className="text-sm">{centerData.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Clock className="w-5 h-5 text-green-600" />
                <span className="text-sm">{centerData.timing.weekdays}</span>
              </div>
            </div>
            <Link to={'/bookapointment'} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Tab Navigation */}
        <div className="flex flex-wrap border-b border-gray-200 mb-8">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'text-green-600 border-green-600'
                    : 'text-gray-600 border-transparent hover:text-green-600'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {activeTab === 'about' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">About Our Center</h2>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {centerData.about.description}
                  </p>
                  <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                    <h3 className="font-semibold text-green-800 mb-2">Our Mission</h3>
                    <p className="text-green-700">{centerData.about.mission}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Specialties</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {centerData.about.specialties.map((specialty, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-md">
                        <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                        <span className="font-medium text-gray-800">{specialty}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Services</h2>
                {centerData.services.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-green-700 mb-4">{category.category}</h3>
                    <div className="space-y-4">
                      {category.treatments.map((treatment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors">
                          <div>
                            <h4 className="font-semibold text-gray-800">{treatment.name}</h4>
                            <p className="text-sm text-gray-600">Duration: {treatment.duration}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">{treatment.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'facilities' && (
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Facilities & Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {centerData.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-md">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <span className="font-medium text-gray-800">{facility}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Certifications & Accreditations</h3>
                  <div className="flex flex-wrap gap-3">
                    {centerData.certifications.map((cert, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'doctors' && (
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Meet Our Doctors</h2>
                <div className="space-y-6">
                  {centerData.doctors.map((doctor, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-lg p-6 flex items-start gap-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                        {doctor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
                        <p className="text-green-600 font-semibold mb-2">{doctor.qualification}</p>
                        <p className="text-gray-600 mb-2">Experience: {doctor.experience}</p>
                        <p className="text-gray-700">Specialization: {doctor.specialization}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
       
            {/* Opening Hours */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Opening Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Weekdays</span>
                  <span className="font-semibold text-gray-800">{centerData.timing.weekdays}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Weekends</span>
                  <span className="font-semibold text-gray-800">{centerData.timing.weekends}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-semibold text-red-600">{centerData.timing.closed}</span>
                </div>
              </div>
            </div>
 

      {/* Quick Contact */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{centerData.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{centerData.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                  <span className="text-gray-700 text-sm">{centerData.address}</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200">
                Get Directions
              </button>
            </div>





          </div>
        </div>
      </div>

      {/* Center Images Gallery Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Center Gallery</h2>
            <p className="text-gray-600 text-lg">Take a visual tour of our facilities and treatment spaces</p>
          </div>

          {/* Main Featured Image */}
          <div className="mb-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={centerData.images[activeImageIndex]}
                alt={`Center view ${activeImageIndex + 1}`}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full p-3 shadow-lg transition-all duration-200 group"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-green-600" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full p-3 shadow-lg transition-all duration-200 group"
              >
                <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-green-600" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-6 right-6 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium">
                {activeImageIndex + 1} / {centerData.images.length}
              </div>
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {centerData.images.map((image, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer rounded-xl overflow-hidden transition-all duration-200 ${
                  index === activeImageIndex 
                    ? 'ring-4 ring-green-500 shadow-lg transform scale-105' 
                    : 'hover:shadow-lg hover:transform hover:scale-105'
                }`}
                onClick={() => setActiveImageIndex(index)}
              >
                <img
                  src={image}
                  alt={`Center thumbnail ${index + 1}`}
                  className="w-full h-24 sm:h-32 lg:h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 transition-all duration-200 ${
                  index === activeImageIndex 
                    ? 'bg-green-500/20' 
                    : 'bg-black/20 group-hover:bg-black/40'
                }`}></div>
                
                {index === activeImageIndex && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-green-500 rounded-full p-2">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Image Categories */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Treatment Rooms</h3>
                <p className="text-gray-600">Serene and hygienic spaces designed for your comfort and healing</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Herbal Preparation</h3>
                <p className="text-gray-600">Traditional methods of preparing authentic Ayurvedic medicines</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Wellness Facilities</h3>
                <p className="text-gray-600">Modern amenities combined with traditional healing environments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detailscenter;