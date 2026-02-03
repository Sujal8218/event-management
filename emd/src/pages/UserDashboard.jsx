import React, { useState } from 'react'
import Header from '../components/Header';

const UserDashboard = () => {

  const [events, setEvents] = useState([
    { id: 1, name: "Tech Conference", date: "2025-05-10", location: "Noida", registered: false },
    { id: 2, name: "Music Fest", date: "2025-06-15", location: "Pokhara", registered: false },
    { id: 3, name: "Hackathon", date: "2025-07-20", location: "Mumbai", registered: false },
  ]);

  const registerHandler = (id) => {
    const updated = events.map((event) =>
      event.id === id ? { ...event, registered: true } : event
    );

    setEvents(updated);
  };

  return (
<div className="bg-[#0f0f0f] min-h-screen p-10 text-white">
    <Header role="user" />
      <h2 className="text-2xl font-semibold mb-6 text-center">
        User Dashboard
      </h2>

      <div className="mt-6">
        <h3 className="text-xl mb-4">Available Events</h3>

        <table className="w-full text-left border border-gray-700">
          <thead className="bg-[#111111]">
            <tr>
              <th className="p-3 border border-gray-700">Event Name</th>
              <th className="p-3 border border-gray-700">Date</th>
              <th className="p-3 border border-gray-700">Location</th>
              <th className="p-3 border border-gray-700">Status</th>
              <th className="p-3 border border-gray-700">Action</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td className="p-3 border border-gray-700">{event.name}</td>
                <td className="p-3 border border-gray-700">{event.date}</td>
                <td className="p-3 border border-gray-700">{event.location}</td>
                <td className="p-3 border border-gray-700">
                  {event.registered ? "Registered" : "Not Registered"}
                </td>
                <td className="p-3 border border-gray-700">
                  {event.registered ? (
                    <button
                      disabled
                      className="bg-gray-600 px-3 py-1 rounded cursor-not-allowed"
                    >
                      Registered
                    </button>
                  ) : (
                    <button
                      onClick={() => registerHandler(event.id)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
                    >
                      Register
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Registered Events Section */}
      <div className="mt-10">
        <h3 className="text-xl mb-4">My Registered Events</h3>

        {events.filter((e) => e.registered).length === 0 ? (
          <p className="text-gray-400">You have not registered for any events yet.</p>
        ) : (
          <ul className="list-disc pl-6">
            {events
              .filter((e) => e.registered)
              .map((event) => (
                <li key={event.id} className="mb-2">
                  {event.name} - {event.date} ({event.location})
                </li>
              ))}
          </ul>
        )}
      </div>

    </div>
  )
}

export default UserDashboard
