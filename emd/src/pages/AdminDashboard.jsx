import React, { useState } from 'react'
import Header from '../components/Header';

const AdminDashboard = () => {

  const [events, setEvents] = useState([]);
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");

  const createEventHandler = (e) => {
    e.preventDefault();

    if (!eventName || !eventDate || !eventLocation) {
      alert("Please fill all fields");
      return;
    }

    const newEvent = {
      id: events.length + 1,
      name: eventName,
      date: eventDate,
      location: eventLocation,
      registrations: 0,
    };

    setEvents([...events, newEvent]);

    setEventName("");
    setEventDate("");
    setEventLocation("");
  };

  const deleteEvent = (id) => {
    const filtered = events.filter((event) => event.id !== id);
    setEvents(filtered);
  };

  return (
    
 <div className="bg-[#0f0f0f] min-h-screen p-10 text-white">
  <Header role="admin" />

      <h2 className="text-2xl font-semibold mb-6 text-center">
        Organizer Dashboard
      </h2>

      {/* Create Event Form */}
      <div className="flex justify-center">
        <form
          onSubmit={createEventHandler}
          className="bg-[#111111] p-6 rounded-xl shadow-lg border border-gray-700 w-[400px]"
        >
          <h3 className="text-lg mb-4 text-center">Create New Event</h3>

          <input
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            className="w-full p-3 mb-3 rounded bg-transparent border border-gray-500 focus:outline-none"
            type="text"
            placeholder="Event Name"
          />

          <input
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full p-3 mb-3 rounded bg-transparent border border-gray-500 focus:outline-none"
            type="date"
          />

          <input
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            className="w-full p-3 mb-4 rounded bg-transparent border border-gray-500 focus:outline-none"
            type="text"
            placeholder="Location"
          />

          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded">
            Create Event
          </button>
        </form>
      </div>

      {/* Event List Section */}
      <div className="mt-10">
        <h3 className="text-xl mb-4">Your Events</h3>

        {events.length === 0 ? (
          <p className="text-gray-400">No events created yet.</p>
        ) : (
          <table className="w-full text-left border border-gray-700">
            <thead className="bg-[#111111]">
              <tr>
                <th className="p-3 border border-gray-700">Event Name</th>
                <th className="p-3 border border-gray-700">Date</th>
                <th className="p-3 border border-gray-700">Location</th>
                <th className="p-3 border border-gray-700">Registrations</th>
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
                    {event.registrations}
                  </td>
                  <td className="p-3 border border-gray-700">
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
