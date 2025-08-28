import React, { useState } from 'react';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    description: '',
    location: '',
  });

  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEvents(prev => [...prev, formData]);
    setFormData({ name: '', date: '', description: '', location: '' });
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredEvents = events.filter(event =>
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Host an Event</h1>

      <form onSubmit={handleSubmit} className="event-form">
        <input
          type="text"
          name="name"
          placeholder="Event Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location (e.g., New York, Hall A)"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Submit Event</button>
      </form>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by location..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <h2>Submitted Events</h2>
      <ul className="event-list">
        {filteredEvents.length === 0 && <p>No events found for this location.</p>}
        {filteredEvents.map((event, index) => (
          <li key={index}>
            <strong>{event.name}</strong><br />
            📅 {event.date} <br />
            📍 {event.location} <br />
            <p>{event.description}</p>
            <iframe
  title={`map-${index}`}
  width="100%"
  height="250"
  style={{ border: 0, marginTop: '10px', borderRadius: '5px' }}
  loading="lazy"
  allowFullScreen
  src={`https://www.google.com/maps?q=${encodeURIComponent(event.location)}&output=embed`}
></iframe>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
