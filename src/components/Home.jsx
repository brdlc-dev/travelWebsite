import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// Images
import paris from "../images/paris.jpg";
import tokyo from "../images/tokyo.jpg";
import newYork from "../images/New York.jpg";
import bali from "../images/Bali.jpg";
import rome from "../images/travel1.jpg";
import seoul from "../images/Seoul.jpg";
import london from "../images/London.jpg";
import dubai from "../images/Dubai.jpg";
import sydney from "../images/Sydney.jpg";
import bangkok from "../images/bangkok.jpg";

const Home = () => {
  const destinations = [
    { city: "Paris", image: paris },
    { city: "Tokyo", image: tokyo },
    { city: "New York", image: newYork },
    { city: "Bali", image: bali },
    { city: "Rome", image: rome },
    { city: "Seoul", image: seoul },
    { city: "London", image: london },
    { city: "Dubai", image: dubai },
    { city: "Sydney", image: sydney },
    { city: "Bangkok", image: bangkok },
  ];

  const reviews = [
    { name: "Maria S.", text: "Found the perfect hotel in Bali. Smooth booking!" },
    { name: "James T.", text: "Great deals on flights to Tokyo. Very reliable!" },
    { name: "Ella P.", text: "Loved the review section — helped me plan my trip." },
  ];

  const [count , setCount] = useState (0);
  const [search, setSearch] = useState ("");
  const filteredDestinations = destinations.filter((dest) =>
    dest.city.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>

    
      {/* Reactivity Demo */}
      <section className="container text-center my-5">
        <h4 className="fw-semibold mb-3 text-white"><i className="bi bi-globe"></i> Reactivity Counter Demo</h4>
        <p className="lead text-white">Current Count: <strong>{count}</strong></p>
        <button className="btn btn-primary me-2" onClick={() => setCount(count + 1)}>Increase</button>
        <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>Decrease</button>
      </section>

      {/* Hero Section */}
      <section className="bg-secondary text-white text-center py-5">
        <div className="container">
          <h1 className="display-5 fw-bold">Explore the World with Ease</h1>
          <p className="lead mb-4">Book flights, hotels, and tours — all in one place.</p>
          <button className="btn btn-light text-primary fw-semibold px-4 py-2">
            <i className="bi bi-airplane-engines me-2"></i> Start Your Journey
          </button>
        </div>
      </section>

     {/* Search Section */}
<section className="container bg-white shadow rounded-4 p-5 my-5">
  <div className="text-center mb-4">
    <h2 className="fw-semibold text-primary">
      <i className="bi bi-search me-2"></i>Find Your Next Adventure
    </h2>
  </div>

  <div className="d-flex justify-content-center">
    <div className="row g-3 w-75 justify-content-center">
      <div className="col-md-6 col-lg-4">
        <input
          type="text"
          className="form-control"
          placeholder="Destination"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="col-md-4 col-lg-2">
        <button className="btn btn-primary w-100">
          <i className="bi bi-search me-2"></i> Search
        </button>
      </div>
    </div>
  </div>
</section>


      {/* Top Destinations */}
      <section className="container py-5">
        <h2 className="text-center mb-5 fw-bold text-primary">
          <i className="bi bi-geo-alt-fill me-2 text-white">Top 10 Destinations</i>
        </h2>
        <div className="row g-4">
          {filteredDestinations.map((dest, index) => (
            <div key={index} className="col-md-3 col-sm-6">
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={dest.image}
                  alt={dest.city}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-semibold">{dest.city}</h5>
                  <p className="text-muted small mb-0">
                    Explore hotels and guided tours
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold text-primary">
            <i className="bi bi-chat-dots-fill me-2"></i>Traveler Reviews
          </h2>
          <div className="row g-4">
            {reviews.map((r, index) => (
              <div key={index} className="col-md-4">
                <div className="card border-0 shadow-sm p-4 h-100">
                  <i className="bi bi-quote text-primary fs-1"></i>
                  <p className="fst-italic text-secondary mb-3">"{r.text}"</p>
                  <h6 className="fw-bold text-dark">{r.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-subtle  py-3 mt-5">
        <p className="mb-0 small">
          &copy; 2025 <strong>Travel Booking & Review Hub</strong>. All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default Home;
