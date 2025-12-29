import React, { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Card } from "react-bootstrap";

import { addToCart } from "../../Reduxx/cartSlicee";
import { addToWishlist } from "../../Reduxx/wishlistSlice";
import { FaHeart } from "react-icons/fa";
import "./Products.css";
import { useSelector } from "react-redux";


//import { removeFromWishlist } from "../Reduxx/wishlistSlice";



const Products = () => {

  const wishlistItems = useSelector(
    state => state.wishlist?.items || []
  );

  const [category, setCategory] = useState('all')
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [wishlistAdded, setWishlistAdded] = useState({});

  useEffect(() => {


  }, [])

  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const productRefs = useRef({});

  const handleAddWishlist = (product) => {
    dispatch(addToWishlist(product));

    setWishlistAdded((prev) => ({
      ...prev,
      [product.id]: true,
    }));
  };


  // const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || [])


  let babyProducts = [

    {
      id: 1,
      name: "Musical Toy Car",
      description: "Toy car with music and lights",
      color: "Blue",
      category: "Toys",
      price: 899,
      img: 'https://i.pinimg.com/736x/8f/13/9c/8f139cc1ff185ed4459e032795ea8371.jpg'
    },

    {
      id: 2,
      name: "Baby Cotton Frock",
      description: "Comfortable cotton frock for daily wear",
      color: "Pink",
      category: "Dresses",
      price: 799,
      img: 'https://i.pinimg.com/1200x/7e/4b/00/7e4b00896a6e783edba00710f2a3dfcd.jpg'
    },
    {
      id: 3,
      name: "Wooden Building Blocks",
      description: "Eco-friendly wooden blocks to improve creativity",
      color: "Multi-color",
      category: "Wooden Toys",
      price: 1299,
      img: 'https://i.pinimg.com/1200x/14/a5/12/14a512e7c445ab54dded0fc4f5f36747.jpg'
    },
    {
      id: 4,
      name: "Baby Rattle Toy",
      description: "Lightweight rattle toy for infants",
      color: "Yellow",
      category: "Toys",
      price: 299,
      img: 'https://i.pinimg.com/736x/36/e6/8a/36e68a60fcbe73195ebada091e0bae6a.jpg'
    },
    {
      id: 5,
      name: "Baby Feeding Bottle",
      description: "BPA-free feeding bottle for babies",
      color: "Transparent",
      category: "Baby Essentials",
      price: 449,
      img: 'https://i.pinimg.com/736x/e8/31/7d/e8317dd247b6e30e74619b4c2e55ffb0.jpg'
    },

    {
      id: 6,
      name: "Baby Winter Cap",
      description: "Soft and warm cap to protect babies from cold",
      color: "Grey",
      category: "Baby Accessories",
      price: 249,
      img: 'https://i.pinimg.com/1200x/65/03/2d/65032dd5c1c987b54cadbf44415b24f9.jpg'
    },

    {
      id: 7,
      name: "Wooden Pull Toy",
      description: "Classic wooden pull toy for toddlers",
      color: "Red",
      category: "Wooden Toys",
      price: 999,
      img: 'https://i.pinimg.com/1200x/ca/4e/98/ca4e9861d2952e8d5077100b35951318.jpg'
    },
    {
      id: 8,
      name: "Baby Nail Care Set",
      description: "Safe nail cutter and file set specially designed for babies",
      color: "Light Blue",
      category: "Baby Care",
      price: 349,
      img: 'https://i.pinimg.com/1200x/21/10/bc/2110bc9bcbb358595cd4539a69da924c.jpg'
    },
    {
      id: 9,
      name: "Baby Bath Towel",
      description: "Soft and absorbent towel for baby bath",
      color: "Green",
      category: "Baby Essentials",
      price: 699,
      img: 'https://i.pinimg.com/736x/0a/59/de/0a59de187cdbfd8175d2bc5d1d51bb8c.jpg'
    },
    {
      id: 10,
      name: "Musical Toy Car",
      description: "Toy car with music and lights",
      color: "Blue",
      category: "Toys",
      price: 899,
      img: 'https://i.pinimg.com/736x/8f/13/9c/8f139cc1ff185ed4459e032795ea8371.jpg'
    },

    {
      id: 11,
      name: "Baby Soft Pillow",
      description: "Comfortable and soft pillow designed for babies",
      color: "White",
      category: "Baby Essentials",
      price: 499,
      img: 'https://i.pinimg.com/1200x/8c/d7/bc/8cd7bc11cf4ae4dcf5305b218e3a410d.jpg'
    },
    {
      id: 12,
      name: "Baby Socks Set",
      description: "Warm and soft socks for newborn babies",
      color: "Multi-color",
      category: "Baby Clothing",
      price: 399,
      img: 'https://i.pinimg.com/1200x/cc/e6/9b/cce69bd1a2a7ed559eb2c27221585133.jpg'
    },
    {
      id: 13,
      name: "Wooden Shape Sorter",
      description: "Educational wooden toy to improve shape recognition",
      color: "Natural Wood",
      category: "Wooden Toys",
      price: 1199,
      img: 'https://i.pinimg.com/1200x/19/9e/fb/199efbf3b19482a122581372fe1068cc.jpg'
    },
    {
      id: 14,
      name: "Baby Crib Mobile Toy",
      description: "Hanging musical toy for baby crib",
      color: "Pastel Colors",
      category: "Toys",
      price: 1499,
      img: 'https://i.pinimg.com/1200x/83/5a/cb/835acbdeb9174ef3d22d89286919c221.jpg'
    },

    {
      id: 15,
      name: "Baby Wear Dress",
      description: "Cute and comfortable wear dress for babies",
      color: "black",
      category: "Dresses",
      price: 1399,
      img: 'https://i.pinimg.com/736x/40/66/c8/4066c81eb0992828c9826e67e996b10d.jpg'
    },

    {
      id: 16,
      name: "Baby Feeding Spoon Set",
      description: "Soft silicone spoons safe for baby feeding",
      color: "Orange",
      category: "Baby Essentials",
      price: 299,
      img: 'https://i.pinimg.com/1200x/5c/7f/e7/5c7fe7b53ff3d2c98c31ce94fc7073f3.jpg'
    },
    {
      id: 17,
      name: "Baby Cotton Bedsheet",
      description: "Soft cotton bedsheet suitable for baby beds",
      color: "Light Blue",
      category: "Home & Bedding",
      price: 899,
      img: 'https://i.pinimg.com/1200x/06/08/c1/0608c126cfbbad3611b5b1b4efd40741.jpg'
    },
    {
      id: 18,
      name: "Plushy Bunny Toy",
      description: "Ultra-soft plush bunny toy safe and gentle for babies",
      color: "White",
      category: "Plushy Toys",
      price: 799,
      img: 'https://i.pinimg.com/736x/83/4c/0b/834c0b38239529228b9564469ca215fc.jpg'
    },

    {
      id: 19,
      name: "Baby Teething Ring",
      description: "Safe teething ring to soothe baby's gums",
      color: "Green",
      category: "Toys",
      price: 199,
      img: 'https://i.pinimg.com/1200x/3f/03/44/3f03449c5339b78619dafc1438acb535.jpg'
    },

    {
      id: 20,
      name: "Plushy Elephant Toy",
      description: "Soft and cuddly elephant plush toy for babies",
      color: "Grey",
      category: "Plushy Toys",
      price: 999,
      img: 'https://i.pinimg.com/1200x/67/b2/f2/67b2f219b793337f1909d197d6226938.jpg'
    }


  ];

  const uniqueCategories = [
    ...new Set(babyProducts.map(item => item.category))
  ];

  // const products = [
  //   { id: 1, name: "Teddy Bear" },
  //   { id: 2, name: "Baby Dress" }
  // ];


  useEffect(() => {
    if (highlightId && productRefs.current[highlightId]) {
      productRefs.current[highlightId].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlightId]);


  return (


    <div style={{ display: "flex" }}>




      <div className="shop-wrapper">

        {/* ===== LEFT SIDEBAR ===== */}
        <div className="sidebar">
          <h4 className="side-title">Categories</h4>

          <button className="cat-btn" onClick={() => setCategory("all")}>
            All
          </button>

          {uniqueCategories.map((cat) => (
            <button
              key={cat}
              className="cat-btn"
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ===== PRODUCTS ===== */}

        <div className="products-container">
          {(category === "all"
            ? babyProducts
            : babyProducts.filter((p) => p.category === category)
          ).map((p) => (

            <div key={p.id} className="product-card">

              <div
                key={p.id}
                ref={(el) => (productRefs.current[p.id] = el)}
                className={`product-card-box ${highlightId == p.id ? "highlight" : ""
                  }`}
              ></div>

              <div className="img-box">

                <div
                  className="wishlist-icon"
                  onClick={() => dispatch(addToWishlist(p))}
                >


                </div>

                <img src={p.img} alt={p.name} />
              </div>

              <p className="category-text">{p.category}</p>
              <h5 className="product-name">{p.name}</h5>
              {/* <p className="price">₹ {p.price}</p> */}

              {/* Hover buttons */}
              <div className="hover-actions">
                {/* <button
                  className="cart-btn"
                  onClick={() => {
                    dispatch(addToCart(p));
                    navigate("/cart");
                  }}
                >
                  Add to Cart
                </button> */}

                <div className="price-box">
                  <p className="price">₹ {p.price}</p>

                  <button
                    className="hover-cart-btn"
                    onClick={() => {
                      dispatch(addToCart(p));
                      navigate("/cart");
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

                {/* ===== Wishlist action ===== */}
                {/* <div className="wishlist-action">
                  {!wishlistAdded[p.id] ? (
                    <div
                      className="add-wishlist"
                      onClick={() => handleAddWishlist(p)}
                    >
                      <span className="heart-icon">
                        <img
                          src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/hearth.png"
                          alt="Wishlist"
                        />
                      </span>
                      <span className="wishlist-text"> {wishlistAdded[p.id] ? "Product Added!" : "Add to Wishlist"}</span>
                    </div>
                  ) : (
                    <div className="wishlist-added">

                      
                      <p className="added-text">Product Added!</p>
                      <span
                        className="browse-wishlist"
                        onClick={() => navigate("/wishlist")}
                      >
                        Browse Wishlist
                      </span>
                    </div>
                  )}
                </div> */}

                <div className="add-wishlist">
                  {/* HEART IMAGE — CLICK DISABLED */}
                  <img
                    src="https://playgrow.qodeinteractive.com/wp-content/uploads/2022/10/hearth.png"
                    alt="wishlist"
                    className="wishlist-heart-img"
                    onClick={(e) => e.stopPropagation()}
                  />

                  {/* TEXT — ONLY THIS IS CLICKABLE */}
                  <span
                    className="wishlist-text"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddWishlist(p);
                    }}
                  >
                    {wishlistAdded[p.id] ? "PRODUCT ADDED!" : "ADD TO WISHLIST"}
                  </span>

                  {wishlistAdded[p.id] && (
                    <div
                      className="browse-wishlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/wishlist");
                      }}
                    >
                      BROWSE WISHLIST
                    </div>
                  )}

                </div>



                {/* <button
                  className="buy-btn"
                  onClick={() => {
                    dispatch(addToCart(p));
                    navigate("/cart");
                  }}
                >
                  Buy Now
                </button> */}
              </div>


            </div>
          ))}
        </div>

      </div>


    </div>



  )

};

export default Products;
