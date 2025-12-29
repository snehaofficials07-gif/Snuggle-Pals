import React from "react";
import "./Cartpage.css"
import { useSelector, useDispatch } from "react-redux";
import { removeItem, increaseQty, decreaseQty, clearCart } from "../Reduxx/cartSlicee";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";



const Cartpage = () => {

  const navigate = useNavigate();


  const cartItems = useSelector(state => state.cart.items);

  console.log(cartItems);


  const dispatch = useDispatch();



  const totalAmount = cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);


  const handleProceed = () => {
    Swal.fire({
      title: "Enter Delivery Details",
      html: `
      <input id="name" class="swal2-input" placeholder="Name">
      <input id="mobile" class="swal2-input" placeholder="Mobile Number">
      <textarea id="address" class="swal2-textarea" placeholder="Address"></textarea>
    `,
      confirmButtonText: "Place Order",
      focusConfirm: false,
      preConfirm: () => {
        const name = document.getElementById("name").value;
        const mobile = document.getElementById("mobile").value;
        const address = document.getElementById("address").value;

        if (!name || !mobile || !address) {
          Swal.showValidationMessage("All fields are required");
          return false;
        }

        return { name, mobile, address };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        placeOrder(result.value);
      }
    });
  };


  const placeOrder = (userDetails) => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    const orderData = {
      user: userDetails,
      products: cartItems, // Redux cart items
      date: new Date().toLocaleDateString()
    };

    localStorage.setItem("orders", JSON.stringify(orderData));

    // 🔥 Redux cart empty
    dispatch(clearCart());

    Swal.fire("Success", "Order placed successfully", "success");

    navigate("/orders");
  };



  return (
    <div style={{ padding: 20 }}>

      <div className="cart-page">

        {/* breadcrumb */}
        <div className="breadcrumb">
          HOME &gt; CART
        </div>

        <div className="cart-container">
          <h2 className="cart-title">Shopping Cart</h2>

          {/* table header */}
          <div className="cart-header">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Subtotal</span>
            <span></span>
          </div>




          {cartItems.length === 0 && <p className="empty-cart">Cart is empty</p>}

          {cartItems.map(item => (
            <div className="cart-row" key={item.id}>

              <div className="cart-product">

                <img src={item.img} alt={item.name} />
                <span>{item.name}</span>
              </div>

              <div className="cart-price">₹{item.price}</div>

              <div className="cart-qty">
                <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
              </div>

              <div className="cart-subtotal">
                <span>₹{Number(item.price)}</span>

              </div>

              <span>
                ₹{Number(item.price) * item.quantity}
              </span>


              <div className="cart-remove">
                <button onClick={() => dispatch(removeItem(item.id))}>✕</button>
              </div>

            </div>
          ))}


          {/* <div className="cart-totals">
            <div>
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>

            <div>
              <strong>Total</strong>
              <strong>₹{totalAmount}</strong>
            </div>

            <button className="pay-btn">
              PROCEED TO PAY
            </button>
          </div> */}


          <div className="cart-totals">
            <h3 className="carttot">Cart totals</h3>

            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>

            <div className="total-row">
              <strong>Total</strong>
              <strong>₹{totalAmount}</strong>
            </div>

            <button className="checkout-btn" onClick={handleProceed}>
              PROCEED TO PAY
            </button>

          </div>


        </div>





      </div>
    </div>




  );
};




// const Cartpage = () => {

//   const cartItems = useSelector((state) => state.cart.items);
//   const dispatch = useDispatch();

//   // TOTAL AMOUNT
//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <div>

//       {/* ================= NAVBAR ================= */}
//       <nav className="main-navbar">

//         <div className="brand">
//           <span className="snuggle">SNUGGLE</span>{" "}
//           <span className="pals">PALS</span>
//           <p>BABY EQUIPMENT</p>
//         </div>

//         <ul className="menu">
//           <li>Home</li>
//           <li>Products</li>
//           <li>Services</li>
//           <li>Pages</li>
//         </ul>

//         <div className="actions">
//           <div className="wishlist">
//             <img
//               src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/hearth.png"
//               alt="wishlist"
//             />
//             <span>Wishlist</span>
//           </div>

//           <div className="cart">
//             <img
//               src="https://playgrow.qodeinteractive.com/wp-content/plugins/playgrow-core/assets/img/cart-full-large.png"
//               alt="cart"
//             />
//             <span>Cart</span>
//           </div>
//         </div>

//       </nav>

//       {/* ================= CART PAGE ================= */}
//       <div className="cart-page">

//         <div className="breadcrumb">HOME &gt; CART</div>

//         <div className="cart-container">

//           <h2 className="cart-title">Shopping Cart</h2>

//           {/* HEADER */}
//           <div className="cart-header">
//             <span>Product</span>
//             <span>Price</span>
//             <span>Quantity</span>
//             <span>Subtotal</span>
//             <span></span>
//           </div>

//           {/* EMPTY CART */}
//           {cartItems.length === 0 && (
//             <p className="empty-cart">Your cart is empty</p>
//           )}

//           {/* CART ITEMS */}
//           {/* {cartItems.map((item) => (
//             <div className="cart-row" key={item.id}>

//               <div className="cart-product">
//                 <img src={item.img} alt={item.name} />
//                 <span>{item.name}</span>
//               </div>

//               <div className="cart-price">₹{item.price}</div>

//               <div className="cart-qty">
//                 <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
//                 <span>{item.quantity}</span>
//                 <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
//               </div>

//               <div className="cart-subtotal">
//                 ₹{item.price * item.quantity}
//               </div>

//               <div className="cart-remove">
//                 <button onClick={() => dispatch(removeItem(item.id))}>✕</button>
//               </div>

//             </div>
//           ))} */}

//           {/* TOTAL SECTION */}
//           {/* {cartItems.length > 0 && (
//             <div className="cart-totals">
//               <div>
//                 <span>Subtotal</span>
//                 <span>₹{totalAmount}</span>
//               </div>

//               <div>
//                 <strong>Total</strong>
//                 <strong>₹{totalAmount}</strong>
//               </div>

//               <button className="pay-btn">
//                 PROCEED TO PAY
//               </button>
//             </div>
//           )} */}

//         </div>
//       </div>

//     </div>
//   );
// };

export default Cartpage;

