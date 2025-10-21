import React from "react";

const Contact = () => {
  return (
    <section className="container py-5">
      <h2 className="text-center fw-bold text-primary mb-4">
        <i className="bi bi-envelope-fill me-2 text-white"></i><p className="text-white">Contact Us</p>
      </h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form className="card border-0 shadow-sm p-4 rounded-4">
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input type="text" className="form-control" placeholder="John Doe" />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input type="email" className="form-control" placeholder="john@example.com" />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write your message..."
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              <i className="bi bi-send-fill me-2"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
