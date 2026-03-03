import React, { useEffect, useState } from "react";
import axios from "axios";

const Inquiry = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      const response = await axios.get("https://samana-backend.onrender.com/api/bookings");
      setInquiries(response.data.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load inquiries");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // Updated loading and error states to be white
  if (loading) return <p className="text-white p-10">Loading inquiries...</p>;
  if (error) return <p className="text-red-400 p-10">{error}</p>;

  return (
    /* Added text-white to the main container */
    <div className="container mx-auto px-4 py-10 text-white">
      <h2 className="text-3xl font-bold mb-6">All Inquiries</h2>
      
      {inquiries.length === 0 ? (
        <p className="text-gray-400">No inquiries found.</p>
      ) : (
        <div className="space-y-6">
          {inquiries.map((inq) => (
            <div
              key={inq._id}
              /* Changed bg to a dark gray to make white text readable */
              className="w-full bg-gray-900 shadow-lg rounded-xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-semibold mb-2 text-white">
                Name : {inq.fullName}
              </h3>
              <p className="text-gray-200">Email : {inq.email}</p>
              <p className="text-gray-200">Phone : {inq.phoneNumber}</p>

              <div className="mt-4">
                <p className="text-white">
                  <span className="font-bold text-blue-400">Check-In:</span>{" "}
                  {new Date(inq.checkIn).toLocaleDateString()}
                </p>
                <p className="text-white">
                  <span className="font-bold text-blue-400">Check-Out:</span>{" "}
                  {new Date(inq.checkOut).toLocaleDateString()}
                </p>
              </div>

              <p className="mt-2 text-white">
                <span className="font-bold">Experience:</span> {inq.experience}
              </p>
              <p className="mt-2 text-gray-300 italic">
                Message : "{inq.message}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inquiry;