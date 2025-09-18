import { Link } from "react-router-dom";
import React, { useState } from "react";

const Bookapointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    city: "",
    contact: "",
    diceCode: "",
    captcha: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple captcha check (hardcoded for demo)
    if (formData.captcha !== "DICE12345") {
      alert("❌ Invalid Captcha. Please try again.");
      return;
    }
    console.log("Booking Data:", formData);
    alert("✅ Appointment booked successfully!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-green-700">
          Book Appointment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name & Age */}
          <div className="flex gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-24 p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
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
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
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
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
            />
            <input
              type="tel"
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-36 p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
            />
          </div>

          {/* Dice Code */}
          <input
            type="text"
            name="diceCode"
            placeholder="Dice Code ID"
            value={formData.diceCode}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
          />

          {/* Captcha */}
          <div className="flex flex-col gap-2">
            <span className="px-4 py-2 font-bold bg-gray-100 rounded-xl text-center tracking-widest text-lg shadow-inner">
              DICE12345
            </span>
            <input
              type="text"
              name="captcha"
              placeholder="Enter Captcha"
              value={formData.captcha}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none shadow-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-md"
          >
            Confirm Booking
          </button>

          {/* Back to Center */}
          <Link
            to={"/centerdetails"}
            className="block w-full text-center py-3 border border-green-600 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-all shadow-sm"
          >
            ← Back to Center
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Bookapointment;
