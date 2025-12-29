// import React from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import "./BlogDetails.css";

// const BlogDetails = () => {
//   const { state } = useLocation();

//   const {id}=useParams()
//   const navigate = useNavigate();

//   if (!state) {
//     return <h2 style={{ padding: "40px" }}>No Blog Found</h2>;
//   }

//   console.log(state);
//   console.log(id);






//   return (
//     <div className="blog-details-page" id='details-page'>

//       {/* <span className="back-btn" onClick={() => navigate(-1)}>
//         ← Back to Blogs
//       </span> */}

//       <img className="details-main-img" src={state.image} alt={state.title} />

//       <div className="story">
//         <h1>{state.title}</h1>

//       <p className="details-intro">{state.intro}</p>

//       <div className="details-images">
//         {state.images?.map((img, i) => (
//           <img key={i} src={img} alt="blog" />
//         ))}
//       </div>

//       <p className="details-content">{state.content}</p>



//       </div>

//     </div>
//   );
// };

// export default BlogDetails;



import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./BlogDetails.css";

const BlogDetails = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const categories = [
    "Care",
    "Infant Space",
    "Baby Growth",
    "Little Treasures",
    "Fun Time",
    "Parenting & Milestones",
  ];

  const [activeCategory, setActiveCategory] = useState(state?.category);

  if (!state) {
    return <h2 style={{ padding: "40px" }}>No Blog Found</h2>;
  }

  return (
    <div className="blog-details-page" id="details-page">

      {/* LEFT SIDE – BLOG CONTENT */}
      <div className="blog-details-content">

        <img
          className="details-main-img"
          src={state.img}
          alt={state.title}
        />

        <div className="story">
          <h1>{state.title}</h1>

          <p className="details-intro">{state.intro}</p>

          
           {Array.isArray(state.images) && (
            <div className="details-images">
              {state.images.map((img, i) => (
                <img key={i} src={img} alt="blog" />
              ))}
            </div>
          )}
         

          


          <p className="details-content">{state.content}</p>
        </div>

      </div>

      {/* RIGHT SIDE – CATEGORIES (ADDED PART) */}
      <div className="blog-details-sidebar">
        <h3>Categories</h3>
        <ul>
          {categories.map((cat, index) => (
            <li
              key={index}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default BlogDetails;
