import React from 'react'
import "./BabySitter.css";
import { useDispatch } from "react-redux";
import { selectService } from "../../Reduxx/serviceSlice";
import Swal from "sweetalert2";
import { addBooking } from "../../Reduxx/bookingSlice";
import { useNavigate } from "react-router-dom";



const plans = [
  {
    type: "Per Day",
    price: "₹800 / day",
    details: "8 hours care, feeding support, playtime & hygiene"
  },
  {
    type: "Weekly",
    price: "₹5000 / week",
    details: "Daily 8 hours, bath support, nap routine & safety care"
  },
  {
    type: "Monthly",
    price: "₹18000 / month",
    details: "Full routine care, growth tracking & parent updates"
  }
];



const BabySitter = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSelectPlan = async (plan) => {
    dispatch(selectService(plan));

   const { value: formValues } = await Swal.fire({
  title: "Baby Sitter Booking 🧸",

  width: "420px", // 👉 alert size control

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
    // 👉 custom styles directly apply
    document.querySelectorAll(".custom-input, .custom-textarea").forEach(el => {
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

    // ❌ EMPTY CHECK
    if (!name || !phone || !email || !address) {
      Swal.showValidationMessage("Please fill all required fields ✋");
      return false;
    }

    // ❌ PHONE NUMBER VALIDATION (10 digits)
    if (!/^[6-9]\d{9}$/.test(phone)) {
      Swal.showValidationMessage("Enter a valid 10-digit phone number 📞");
      return false;
    }

    // ❌ EMAIL VALIDATION
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      Swal.showValidationMessage("Enter a valid email address 📧");
      return false;
    }

    return { name, phone, email, address, notes };
  }
});

    if (formValues) {

      const now = new Date();
      dispatch(addBooking({
         id: Date.now(),
        service: "Baby Sitter",
        plan: plan.type,
        price: plan.price,
         date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      }));

      Swal.fire({
        icon: "success",
        title: "Booking Confirmed 🎉",
        text: "Your babysitter is reserved!",
        confirmButtonColor: "#e39a6a",
      });

      navigate("/services"); // 👈 back to services page

    }
  };


  return (
    <div>
      <div className="babysitter-page">
        <h1>Baby Sitter Plans 👶</h1>

        <div className="plans">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="plan-card"
              // onClick={() => dispatch(selectService(plan))}
            >
              <h3>{plan.type}</h3>
              <h3>{plan.price}</h3>
              <p>{plan.details}</p>
              <button onClick={() => handleSelectPlan(plan)}>Select Plan</button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default BabySitter