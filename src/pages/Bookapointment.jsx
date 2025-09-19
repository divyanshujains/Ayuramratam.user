import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { Upload } from "lucide-react";

const services = [
  {
    category: "Core Panchakarma Treatments",
    treatments: [
      { name: "Vamana (Therapeutic Vomiting)" },
      { name: "Virechana (Purgation)" },
      { name: "Basti (Medicated Enema)" },
      { name: "Nasya (Nasal Administration)" },
      { name: "Raktamokshana (Bloodletting)" },
    ],
  },
  {
    category: "Massage & Body Therapies",
    treatments: [
      { name: "Abhyanga (Full Body Massage)" },
      { name: "Shirodhara (Oil Pouring)" },
      { name: "Pizhichil (Oil Bath)" },
      { name: "Udvartana (Herbal Scrub)" },
    ],
  },
  {
    category: "Specialized Treatments",
    treatments: [
      { name: "Karna Purana (Ear Treatment)" },
      { name: "Netra Tarpana (Eye Treatment)" },
      { name: "Akshi Tarpana (Eye Rejuvenation)" },
    ],
  },
];

const Bookapointment = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    city: "",
    contact: "",
    doctorPrescribedProblem: "",
    diceCode: "",
    service: "",
    conditionPhoto: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, conditionPhoto: file });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.diceCode !== "DICE12345") {
      alert("❌ Invalid Captcha. Please try again.");
      return;
    }
    console.log("Booking Data:", formData);
    alert("✅ Appointment booked successfully!");
    navigate("/Ai");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-green-700">
          🌿 Book Your Appointment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name & Age */}
          <div className="flex gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-28 p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
          />

          {/* City & Contact */}
          <div className="flex gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
            />
            <input
              type="tel"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-40 p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
            />
          </div>

          {/* Doctor Prescribed Problem */}
          <textarea
            name="doctorPrescribedProblem"
            placeholder="Doctor prescribed problem or symptoms (Optional)"
            value={formData.doctorPrescribedProblem}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm resize-none"
          />

          {/* Condition Photo Upload */}
          <div className="border-2 border-dashed border-green-400 rounded-xl p-6 text-center hover:bg-green-50 transition cursor-pointer">
            <label className="flex flex-col items-center justify-center gap-3 cursor-pointer">
              <Upload className="w-8 h-8 text-green-600" />
              <span className="text-sm text-gray-600">
                {formData.conditionPhoto
                  ? formData.conditionPhoto.name
                  : "Upload Current Condition Photo"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Service Select */}
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
          >
            <option value="">-- Select a Service --</option>
            {services.map((serviceGroup, idx) => (
              <optgroup key={idx} label={serviceGroup.category}>
                {serviceGroup.treatments.map((treatment, i) => (
                  <option key={i} value={treatment.name}>
                    {treatment.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          {/* Dice Code Section */}
          <div className="flex flex-col gap-2">
            <span className="px-4 py-2 font-bold bg-gray-100 rounded-xl text-center tracking-widest text-lg shadow-inner">
              DICE12345
            </span>
          </div>


          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-md"
          >
            Go to Quiz
          </button>

          {/* Back to Center */}
          <Link
            to={"/centerdetails"}
            className="block w-full text-center py-3 border border-green-600 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-all shadow-sm"
          >
            ← Back to Home
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Bookapointment;
