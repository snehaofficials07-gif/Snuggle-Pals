import React from 'react'
import "./Services.css";
import { useDispatch } from "react-redux";
import { selectService } from "../../Reduxx/serviceSlice";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { removeBooking } from "../../Reduxx/bookingSlice";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";



const Services = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleBabySitter = () => {
    dispatch(selectService("BABY_SITTER"));
    navigate("/baby-sitter");
  };

  const bookings = useSelector(state => state.booking.bookings);
  const location = useLocation();

useEffect(() => {
  Swal.close(); // 👈 route change aagum podhu popup close
}, [location]);


  return (
    <div>




      <div className="services-page">
        <h1 className="services-title">Our Loving Services 💕</h1>

        <div className="services-layout">

          {/* LEFT SIDE */}
          <div className="services-left">
            <div className="services-cards">

              {/* Baby Sitter */}
              <div className="service-card" onClick={handleBabySitter}>
                <img
                  src="https://i.pinimg.com/736x/29/c9/87/29c98780f90a69d051d99539ad2a5a79.jpg"
                  alt="Baby Sitter"
                />
                <h3 className='bby'>Baby Sitter</h3>
                <p>
                  Trained and caring baby sitters who provide safe supervision,
                  diaper care, and playful activities.
                </p>
                <button onClick={() => navigate("/baby-sitter")}>
                  View Plans →
                </button>
              </div>

              {/* Baby Care */}
              <div className="service-card">
                <img
                  src="https://i.pinimg.com/1200x/c9/d9/2f/c9d92fe33a325ddeccb4f8a032e49471.jpg"
                  alt="Baby Care"
                  className='bbycare'
                />
                <h2>Baby Care</h2>
                <p>
                  Professional baby care services focused on hygiene, feeding,
                  comfort, and emotional well-being.
                </p>
                <button onClick={() => navigate("/babycare")}>
                  View Plans →
                </button>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE – BOOKINGS */}
          <div className="booking-panel">
            <h3>Your Bookings 🧾</h3>

            {bookings.length === 0 ? (
              <p>No bookings yet</p>
            ) : (
              bookings.map((item, index) => (
                <div className="booking-card" key={item.id}>
                  <p><b>Service:</b> {item.service}</p>
                  <p><b>Plan:</b> {item.plan}</p>
                  <p><b>Price:</b> {item.price}</p>
                  <p className="booking-time">
                    {item.date} • {item.time}
                  </p>

                  <button
                    className="cancel-btn"
                    onClick={() => dispatch(removeBooking(item.id))}
                  >
                    Cancel ❌
                  </button>

                </div>
              ))
            )}
          </div>

        </div>
      </div>




    </div>
  )
}

export default Services