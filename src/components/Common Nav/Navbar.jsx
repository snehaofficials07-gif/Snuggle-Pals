import React from 'react'
import './Navbar.css'
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {

    const navigate = useNavigate();

    const cartItems = useSelector(state => state.cart.items); 

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const wishlistCount = useSelector(
  state => state.wishlist?.items?.length || 0
);


    return (
        <div>


            <nav className="main-navbar">

                {/* LEFT : BRAND */}
                <div className="brand">
                    <span className="snuggle">SNUGGLE</span>{" "}
                    <span className="pals">PALS</span>
                    <p>BABY EQUIPMENT</p>
                </div>

                {/* CENTER : MENU */}
                <ul className="menu">
                    <li onClick={()=>navigate("/homenav")}> Home</li>
                    <li onClick={()=>navigate("/products")}>Products</li>
                    <li onClick={()=>navigate("/services")}>Services</li>
                    <li onClick={()=>navigate("/blogs")}>Blog</li>
                    <li onClick={()=>navigate("/orders")}>Orders</li>
                    <li onClick={()=>navigate("/stories")}>Stories</li>
                </ul>

                {/* RIGHT : ACTIONS */}
                <div className="right">
                    <div onClick={() => navigate("/wishlist")} className="wishlist">
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/hearth.png"
                            alt="Wishlist"
                        />
                        <span>Wishlist</span>
                        <span className="wishlist-count" >{wishlistCount}</span>
                    </div>


                    <div className="cart" onClick={() => navigate("/cart")}>
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/plugins/playgrow-core/assets/img/cart-full-large.png"
                            alt="Cart"
                        />

                        {cartCount > 0 && (
                            <span className="cart-count">{cartCount}</span>
                        )}

                        <span>Cart</span>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default Navbar