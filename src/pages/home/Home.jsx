import React, { useState, useEffect } from "react";
import "./Home.css";
import AdCard from "../../compoment/Card/Cards.jsx";
import Navbar from "../../compoment/navbar/Navbar.jsx";
import { getAdsFromCollection } from "../../firebase.jsx";
import Footer from "../../compoment/footer/footer.jsx";

const Home = () => {
  const [ads, setAds] = useState([]);
  
 

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const adsData = await getAdsFromCollection();
        if (Array.isArray(adsData)) {
          setAds(adsData);
        } else {
          console.error("Fetched data is not an array:", adsData);
          setAds([]); // Ensure ads is always an array
        }
      } catch (error) {
        console.error("Error fetching ads:", error);
      }
    };

    fetchAds();
  }, []);

  return (
    <div className="home">
      <Navbar />
      <div className="body">
        <div className="recommendations-container">
          <h2 className="recommendations-title">Fresh Recommendations</h2>
          <h2 className="recommendations-title"></h2>
          
<div className="card-wrapper">


  
  {ads.length === 0 ? (
    <p>Loading ads...</p>
  ) : (
    ads.map((ad) => (
      <AdCard
        key={ad.id}
        id={ad.id}
        imageUrl={ad.imageUrl}
        price={ad.price}
        title={ad.title}
        city={ad.city}
        createdAt={ad.createdAt}
      />
    ))
  )}
</div>

        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;

























// import React, { useState, useEffect } from 'react';
// import Navbar from '../../compoment/navbar/navbar';
// import Footer from '../../compoment/footer/footer';
// import Card from '../../compoment/Card/Cards';
// import Navbar from "../../compoment/footer/Footer"
// // Dummy function to simulate fetching ads from a database
// const getAdsFromCollection = async () => {
//   return [
//     {
//       id: 1,
//       imageUrl: "https://via.placeholder.com/150",
//       price: "₹10,000",
//       title: "Smartphone",
//       city: "Delhi",
//       createdAt: "2025-03-25",
//     },
//     {
//       id: 2,
//       imageUrl: "https://via.placeholder.com/150",
//       price: "₹25,000",
//       title: "Laptop",
//       city: "Mumbai",
//       createdAt: "2025-03-24",
//     },
//   ];
// };

// const Home = () => {
//   const [ads, setAds] = useState([]);

//   useEffect(() => {
//     const fetchAds = async () => {
//       try {
//         const adsData = await getAdsFromCollection(); // Fetch ads
//         setAds(adsData);
//       } catch (error) {
//         console.error("Error fetching ads:", error);
//       }
//     };

//     fetchAds();
//   }, []); // Runs once when the component mounts

//   return (
//     <div className="home">
//       <Navbar />
//       <div className="body">
//         <div className="recommendations-container">
//           <h2 className="recommendations-title">Fresh Recommendations</h2>
//           <div className="card-wrapper">
//             {ads.length === 0 ? (
//               <p>Loading ads...</p>
//             ) : (
//               ads.map((ad) => (
//                 <Card
//                   key={ad.id}
//                   id={ad.id}
//                   imageUrl={ad.imageUrl}
//                   price={ad.price}
//                   title={ad.title}
//                   city={ad.city}
//                   createdAt={ad.createdAt}
//                 />
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Home;
