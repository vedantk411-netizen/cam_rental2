import React, { useEffect, useState } from "react";
import axios from "axios";

const Customers = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/messages");
        setMessages(res.data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">📩 Customer Messages</h1>
      {messages.length === 0 ? (
        <p className="text-gray-600">No messages found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="shadow-lg bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-xl transition"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {msg.name}
              </h2>
              <p className="text-sm text-gray-500">{msg.email}</p>
              <p className="mt-2 text-gray-700">{msg.message}</p>
              <p className="text-xs text-gray-400 mt-3">
                {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Customers;
