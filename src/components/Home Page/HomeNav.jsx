import React from 'react'
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./HomeNav.css"
import { useNavigate } from "react-router-dom";

const HomeNav = () => {

    const navigate = useNavigate();

    const cartItems = useSelector(state => state.cart.items);

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    return (

        <div>

            {/* TOP NAV */}
            <div className="top-nav">
                <ul>
                    <li>Home</li>
                    <li>Products</li>
                    <li>Services</li>
                    <li>Pages</li>
                </ul>
            </div>

            {/* SECOND NAV */}
            <div className="second-nav">
                <div className="left">
                    <div className="newin">
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/rainbow.png"
                            alt="New In"
                        />
                        <span>New In</span>
                    </div>

                    <div className="story">
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/star.png"
                            alt="Stories"
                        />
                        <span >Stories</span>
                    </div>

                </div>

                <div className="center">
                    <h2 className="brand-name">
                        <span className="snuggle">SNUGGLE</span>{" "}
                        <span className="pals">PALS</span>
                    </h2>

                </div>

                <div className="right">
                    <div className="wishlist">
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/hearth.png"
                            alt="Wishlist"
                        />
                        <span>Wishlist</span>
                    </div>

                    {/* 
                    <div className="cart" onClick={() => navigate("/cart")}>
                        <img
                            src="https://playgrow.qodeinteractive.com/wp-content/plugins/playgrow-core/assets/img/cart-full-large.png"
                            alt="Cart"
                        />
                        <span>Cart</span>
                    </div> */}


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
            </div>







        </div>
    )
}

export default HomeNav