import React from "react";
import { useDispatch } from "react-redux";
import { selectService } from "../../Reduxx/serviceSlice";
import "./BabyCare.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { addBooking } from "../../Reduxx/bookingSlice";

const BabyCare = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const plans = [
    {
      title: "Hourly Care",
      price: "₹499 / hour",
      desc: "Short-term baby care including feeding, hygiene, and supervision.",
    },
    {
      title: "Half Day Care",
      price: "₹2499 / 6 hours",
      desc: "Balanced baby care with feeding, nap routine, and playtime.",
    },
    {
      title: "Full Day Care",
      price: "₹3999 / day",
      desc: "Complete baby care including hygiene, sleep routine, and bonding.",
    },
  ];

  const handleSelectPlan = async (plan) => {
    dispatch(selectService(plan));

    const { value: formValues } = await Swal.fire({
      title: "Baby Care Booking 🧸",
      width: "420px",
      html: `
        <input id="swal-name" class="swal2-input custom-input" placeholder="Parent Name">
        <input id="swal-phone" class="swal2-input custom-input" placeholder="Phone Number">
        <input id="swal-email" class="swal2-input custom-input" placeholder="Email">
        <textarea id="swal-address" class="swal2-textarea custom-textarea" placeholder="Address"></textarea>
        <textarea id="swal-notes" class="swal2-textarea custom-textarea" placeholder="Notes (optional)"></textarea>
      `,
      confirmButtonText: "Confirm Booking",
      confirmButtonColor: "#e39a6a",
      showCancelButton: true,
      focusConfirm: false,

      didOpen: () => {
        document
          .querySelectorAll(".custom-input, .custom-textarea")
          .forEach((el) => {
            el.style.border = "2px solid #e39a6a";
            el.style.borderRadius = "10px";
            el.style.fontSize = "14px";
            el.style.color = "#5a3b2e";
          });
      },

      preConfirm: () => {
        const name = document.getElementById("swal-name").value.trim();
        const phone = document.getElementById("swal-phone").value.trim();
        const email = document.getElementById("swal-email").value.trim();
        const address = document.getElementById("swal-address").value.trim();
        const notes = document.getElementById("swal-notes").value.trim();

        if (!name || !phone || !email || !address) {
          Swal.showValidationMessage("Please fill all required fields ✋");
          return false;
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
          Swal.showValidationMessage(
            "Enter a valid 10-digit phone number 📞"
          );
          return false;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
          Swal.showValidationMessage("Enter a valid email address 📧");
          return false;
        }

        return { name, phone, email, address, notes };
      },
    });

    // ✅ SUCCESS FLOW
    if (formValues) {
      const now = new Date();

      dispatch(
        addBooking({
          id: Date.now(),
          service: "Baby Care",
          plan: plan.title,
          price: plan.price,
          customer: formValues,
          date: now.toLocaleDateString(),
          time: now.toLocaleTimeString(),
        })
      );

      Swal.fire({
        icon: "success",
        title: "Booking Confirmed 💕",
        text: "Our baby care team will contact you soon!",
        confirmButtonColor: "#e39a6a",
      }).then(() => {
        navigate("/services");
      });
    }
  };

  return (
    <div className="service-page">
      <h1>Baby Care Plans</h1>

      <div className="plans-container">
        {plans.map((plan, i) => (
          <div className="plan-card" key={i}>
            <h2>{plan.title}</h2>
            <h3>{plan.price}</h3>
            <p>{plan.desc}</p>
            <button onClick={() => handleSelectPlan(plan)}>
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BabyCare;
