// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Blog.css";

// const Blog = () => {
//   const navigate = useNavigate();

//   const categories = [
//     "Care",
//     "Nursery",
//     "Nurturing",
//     "Play",
//     "Toys"
//   ];

//   const blogs = [
//     {
//       id: 1,
//       category: "Care",
//       title: "Daily Baby Care Essentials",
//       image:
//         "https://images.unsplash.com/photo-1546015720-b8b30df5aa27",
//       intro:
//         "Caring for a baby is one of the most beautiful and meaningful responsibilities of parenthood. Baby care is not only about choosing the right products, but also about understanding your babys needs and responding with patience, love, and consistency. From the first day, proper care helps babies feel safe, comfortable, and secure.Daily baby care includes maintaining hygiene, choosing gentle skincare products, and ensuring your baby stays clean and comfortable throughout the day. Since a babys skin is very sensitive, using mild, baby-friendly products is essential to prevent rashes, dryness, and irritation. Regular bathing, timely diaper changes, and clean clothing help keep babies healthy and happy.",
//       content:
//         "Sleep plays a vital role in a babys growth and development. Creating a calm and cozy sleeping environment helps babies rest better and supports their physical and mental development. A consistent sleep routine also helps parents understand their babys patterns and needs more clearly.Care is also about paying attention to emotional well-being. Holding your baby, talking softly, making eye contact, and responding to their cries build a strong emotional bond. This early bonding creates a sense of trust and security, which is very important for a babys overall development.Good baby care is a balance of physical comfort, emotional connection, and a safe environment. With the right care, babies grow with confidence, comfort, and happiness. At our store, we offer carefully selected baby care essentials to support parents in giving their little ones the best start in life.",
//       images: [
//         "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
//         "https://images.unsplash.com/photo-1519689680058-324335c77eba"
//       ]
//     },
//     {
//       id: 2,
//       category: "Play",
//       title: "Why Play is Important",
//       image:
//         "https://images.unsplash.com/photo-1596464716127-f2a82984de30",
//       intro:
//         "Play helps children learn, grow and express emotions naturally.",
//       content:
//         "Full play content goes here...",
//       images: [
//         "https://images.unsplash.com/photo-1596464715754-4d2bff1bfc3b",
//         "https://images.unsplash.com/photo-1596464715224-82b5c9a1c4d7"
//       ]
//     }
//   ];

//   const [activeCategory, setActiveCategory] = useState("Care");

//   const filteredBlogs = blogs.filter(
//     (blog) => blog.category === activeCategory
//   );

//   return (
//     <div className="blog-wrapper">

//       {/* LEFT SIDE */}
//       <div className="blog-left">
//         {filteredBlogs.map((blog) => (
//           <div key={blog.id} className="blog-card">

//             <img src={blog.image} alt={blog.title} />

//             <h2>{blog.title}</h2>

//             <p>{blog.intro.substring(0, 120)}...</p>

//             <span
//               className="read-more"
//               onClick={() =>
//                 navigate(`/blog/${blog.id}`, { state: blog })
//               }
//             >
//               Read More →
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* RIGHT SIDE */}
//       <div className="blog-right">
//         <h3>Categories</h3>
//         <ul>
//           {categories.map((cat, i) => (
//             <li
//               key={i}
//               className={activeCategory === cat ? "active" : ""}
//               onClick={() => setActiveCategory(cat)}
//             >
//               {cat}
//             </li>
//           ))}
//         </ul>
//       </div>

//     </div>
//   );
// };

// export default Blog;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Blog.css";

const Blog = () => {
    const navigate = useNavigate();

    const categories = [

        'all',
        "Care",       
        "Infant Space",
        "Baby Growth",
        "Little Treasures",
        "Fun Time",
        "Parenting & Milestones"
       
        
    ];


    const blogs = [
        {
            id: 1,
            category: "Care",
            title: "Fun, colourfull design for childrens lunch necesseties.",
            img: "https://playgrow.qodeinteractive.com/wp-content/uploads/2022/12/b-m-l-img-12.jpg",
            intro:
                "Caring for a baby is one of the most beautiful and meaningful responsibilities of parenthood. Baby care is not just about products, but about understanding your babys needs, routines, and emotions from the very beginning.From the moment a baby is born, every small action taken by parents plays an important role in shaping physical comfort, emotional security, and overall development. Caring for a baby is not just about routine tasks, but about understanding needs and responding with patience and love.",
            content:  
                "Daily baby care includes maintaining hygiene, using gentle skincare products, regular bathing, clean clothing, and timely diaper changes. A baby's skin is extremely sensitive, so mild and chemical-free products are essential to avoid rashes and irritation. Along with physical care, emotional bonding plays a major role. Holding your baby, responding to cries, and speaking softly helps build trust and emotional security. A calm environment, proper sleep routine, and safe surroundings together form the foundation of healthy baby care.Sleep is another essential part of baby care. Babies need a calm and consistent sleep routine to support brain development and physical growth. A quiet environment, soft bedding, and predictable bedtime habits help babies sleep better and feel secure. Good sleep patterns also support mood balance and healthy feeding schedules.Emotional care is just as important as physical care. Holding your baby, responding to cries, making eye contact, and talking softly builds trust and emotional bonding. Babies who feel emotionally secure tend to develop confidence and curiosity as they grow. Proper baby care creates a strong foundation that supports happiness, health, and emotional well-being.",
            images:[
                "https://i.pinimg.com/736x/96/c6/d2/96c6d2bf42fd1beeeae1e4ff1ee80b21.jpg",
                "https://playgrow.qodeinteractive.com/wp-content/uploads/2022/12/b-s-img-2.jpg"
            ]
                
                             
            
        },

        {
            id: 2,
            category: "Infant Space",
            title: "Creating a Safe and Cozy Infant Space at Home",
            img: "https://i.pinimg.com/736x/cf/6e/38/cf6e38e3260e267b46437c714508e044.jpg",
            intro:
                "An infant space is where your baby sleeps, plays, and spends most of their early days. Designing this space with safety and comfort in mind is extremely important.A safe and calming environment helps babies feel relaxed, protected, and comfortable during sleep and playtime.",
            content:
                "A good infant space should be clutter-free, well-ventilated, and filled with soft lighting. Use baby-safe furniture, avoid sharp edges, and keep electrical items out of reach. Neutral colors create a calming atmosphere and help babies feel relaxed. Keeping the infant space clean and organized not only ensures safety but also supports better sleep and emotional comfort for your baby. Safety should always be the first priority when setting up an infant space. Sharp edges, loose wires, heavy objects, and unsafe furniture should be avoided. Baby-proofing measures such as corner guards, secure storage, and stable furniture reduce the risk of accidents and injuries.Comfort also plays a major role in an infant’s environment. Soft lighting, breathable fabrics, and neutral colors create a peaceful atmosphere that supports better sleep. Overstimulating colors or loud surroundings may cause restlessness, while calm spaces help babies relax naturally.Cleanliness is essential for maintaining infant health. Regular cleaning, proper ventilation, and organized storage help create a hygienic space. A well-designed infant space supports emotional comfort, better sleep patterns, and a sense of safety, allowing babies to grow peacefully.",
             images:[
                "https://i.pinimg.com/1200x/17/a9/e0/17a9e0dc8c54386b3769cc31b01ce295.jpg",
                "https://i.pinimg.com/1200x/2e/4f/ce/2e4fce609ba585c37167d48644251567.jpg"
            ]
        },

        {
            id: 3,
            category: "Baby Growth",
            title: "Understanding Baby Growth and Development Stages",
            img: "https://i.pinimg.com/1200x/bc/50/1c/bc501ce5377df509b5272b4e8de63c9c.jpg",
            intro:
                "Every baby grows at their own pace. Understanding baby growth stages helps parents support physical, mental, and emotional development effectively.Baby growth is a beautiful and continuous journey that includes physical, emotional, and cognitive development. Each baby grows at their own pace, and understanding these stages helps parents provide the right support at the right time.",
            content:
                "Baby growth includes physical milestones like crawling and walking, as well as mental and emotional development. Nutrition, sleep, play, and interaction all influence healthy growth. Talking, singing, and engaging with your baby helps develop communication skills. Monitoring growth regularly helps parents identify needs early and provide the right support at each stage.Physical growth includes milestones such as rolling over, crawling, standing, and walking. These movements strengthen muscles and coordination. Adequate nutrition, regular sleep, and a safe environment are essential to support healthy physical development.Mental and emotional growth is equally important. Babies learn through observation, interaction, and repetition. Talking, singing, reading, and playing help stimulate brain development and communication skills. Emotional reassurance from parents builds confidence and emotional stability.It is important not to compare babies with one another. Growth timelines may vary, and each child develops uniquely. Encouragement, patience, and love help babies thrive naturally and confidently throughout their early years.",
            images: [
                "https://i.pinimg.com/1200x/e8/77/0b/e8770b4e275c08e85d99615545035a3a.jpg",
                "https://i.pinimg.com/1200x/07/a0/f7/07a0f7856e5d169aca7bcb93e402826d.jpg"
            ]
        },

        {
            id: 4,
            category: "Little Treasures",
            title: "Little Treasures That Make Big Memories",
            img: "https://i.pinimg.com/1200x/e9/2d/b0/e92db00afa5e9c71f62af2b315d2e7ec.jpg",
            intro:
                "Little treasures are the small yet meaningful items and moments that create emotional comfort and lasting memories in a baby’s life. These treasures may include toys, blankets, keepsakes, or even daily routines that bring familiarity and joy.",
            content:
                "Babies often form emotional connections with certain objects that make them feel safe and relaxed. A favorite toy or soft blanket can provide comfort during sleep or unfamiliar situations. These items support emotional security and independence.For parents, little treasures include first smiles, first steps, and everyday moments that quickly become precious memories. Preserving these moments through photos, keepsakes, and mementos strengthens emotional bonds.Little treasures remind us that happiness is often found in the simplest moments. They create warmth, trust, and emotional connection that lasts a lifetime.",
            images: [
                "https://i.pinimg.com/1200x/2d/08/90/2d089013363a6677f8529d89d2e628ae.jpg",
                "https://i.pinimg.com/736x/a2/b7/b1/a2b7b1beac0d375bdba9b3460313ca1d.jpg"
            ]
        },

        {
            id: 5,
            category: "Fun Time",
            title: "Fun Time Activities That Boost Baby Happiness",
            img: "https://i.pinimg.com/736x/66/64/fc/6664fc481bdea8e0a681eee073ca5e10.jpg",
            intro:
                "Fun time is not just entertainment for babies, it is a powerful way to support learning and emotional development.Fun time is an essential part of a baby’s development and should be included in daily routines. Play is not just entertainment—it helps babies learn, explore, and express emotions naturally.",
            content:
                "Simple activities such as tummy time, playing with soft toys, listening to music, and interacting with colorful objects stimulate brain development and improve motor skills. Playtime encourages curiosity and creativity from an early age.When parents actively participate in fun activities, babies feel emotionally connected and secure. Smiles, laughter, and playful interaction strengthen bonding and build confidence. Fun time also helps reduce stress and promotes positive emotional growth.Through play, babies learn problem-solving, coordination, and social skills. A balance of fun and routine supports healthy development and joyful learning.",
            images: [
                "https://i.pinimg.com/1200x/22/98/0b/22980beda02324d0158326de2698ac02.jpg",
                "https://i.pinimg.com/736x/7b/75/af/7b75af7b14ba6188998789745e97aa58.jpg"

            ]
               

              
        },

        {
            id: 6,
            category: "Parenting & Milestones",
            title: "Parenting Journey and Baby Milestones Explained",
            img: "https://i.pinimg.com/736x/38/0c/54/380c544c0b93587841cd84bdd160c398.jpg",
            intro:
                "Parenting is a journey filled with learning, emotions, challenges, and milestones. Every stage of a baby’s life brings new experiences and responsibilities for parents.",
            content:
                "Milestones such as first smiles, first words, and first steps are exciting moments that reflect growth and development. Tracking milestones helps parents understand progress and identify needs early, ensuring proper support.Parenting also requires patience, adaptability, and emotional strength. Babies grow and change rapidly, and parents learn alongside them. Providing encouragement, structure, and unconditional love builds confidence and security.There is no perfect way to parent—every family’s journey is unique. What matters most is presence, care, and understanding. Parenting is about nurturing growth while creating a loving and supportive environment for children to thrive.",
            images: [
                "https://i.pinimg.com/1200x/5f/27/76/5f27767b85d6b4ea5985ffb792944e8a.jpg",
                "https://i.pinimg.com/736x/d7/6b/35/d76b3598dc65cd4ea8d60aaf5f7fafac.jpg"
            ]
        }
    ];


    const [activeCategory, setActiveCategory] = useState("all");

    const filteredBlogs = blogs.filter(
        (blog) => activeCategory=='all'? blogs : blog.category === activeCategory
    );

    return (
        <div className="blog-wrapper">
            {/* LEFT */}
            <div className="blog-left">
                {filteredBlogs.map((blog) => (
                    <div key={blog.id} className="blog-card">
                        <img src={blog.img} alt={blog.title} />
                        <h2>{blog.title}</h2>
                        {/* <p>{blog.image}</p> */}
                      

                        <p>
                            {blog.intro?.length > 120
                                ? blog.intro.substring(0, 120) + "..."
                                : blog.intro}
                        </p>

                        <span
                            className="read-more"
                            onClick={() =>
                                navigate(`/blogdetail/${blog.id}`, { state: blog })
                            }>

                            Read More →
                        </span>

                    </div>
                ))}
            </div>

            {/* RIGHT */}
            <div className="blog-right">
                <h3>Categories</h3>
                <ul>
                 
                    {categories.map((cat) => (
                        <li
                            key={cat}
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

export default Blog;
