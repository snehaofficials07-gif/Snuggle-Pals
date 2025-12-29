// import { useSelector, useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { removeFromWishlist } from "../Reduxx/wishlistSlice";

// const Wishlist = () => {
//   const wishlist = useSelector(state => state.wishlist);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   if (wishlist.length === 0) {
//     return <h2 style={{ padding: "40px" }}>Your wishlist is empty 💔</h2>;
//   }

//   return (
//     <div className="wishlist-page">
//       <h2>Your Wishlist 💖</h2>

//       <div className="wishlist-grid">
//         {wishlist.map(p => (
//           <div className="wishlist-card" key={p.id}>
//             <img src={p.img} alt={p.name} />

//             <h4>{p.name}</h4>
//             <p>{p.category}</p>
//             <p className="price">₹ {p.price}</p>

//             <button
//               onClick={() =>
//                 navigate(`/products?highlight=${p.id}`)
//               }
//             >
//               View Product
//             </button>

//             <button
//               className="remove"
//               onClick={() => dispatch(removeFromWishlist(p.id))}
//             >
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Wishlist;


import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../Reduxx/wishlistSlice";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

const Wishlist = () => {

  const wishlist = useSelector(
  state => state.wishlist?.items || []
);
 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return <h2 style={{ textAlign: "center", padding: "40px" }}>
      Your wishlist is empty 💔
    </h2>;
  }

  return (
    <div className="wishlist-container">
      {wishlist.map(item => (
        <div className="wishlist-card" key={item.id}>
          <img src={item.img} alt={item.name} />

          <div className="wishlist-info">
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p className="price">₹ {item.price}</p>

            <div className="wishlist-actions">
              <button onClick={() => navigate(`/products#${item.id}`)}>
                View Product
              </button>
              <button
                className="remove"
                onClick={() => dispatch(removeFromWishlist(item.id))}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Wishlist;
