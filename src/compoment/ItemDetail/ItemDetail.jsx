import React, { useEffect, useState } from "react";
import "./ItemDetail.css"; // Import CSS file
import { useNavigate, useParams } from "react-router-dom";
import { getAdById } from "../../firebase.jsx"; // Ensure this is correctly defined in your project
import Navbar from "../../compoment/Navbar/Navbar";  // ✅ Fixed import
import Footer from "../../compoment/Footer/Footer.jsx";  // ✅ Fixed import
// import Detail from "../..compoment/detail/detail.jsx";
import Detail from "../detail/detail.jsx";


const ItemDetail = () => {
  const { id } = useParams(); // Get the ID from the URL
  const [product, setProduct] = useState(null);
  const [ad, setAd] = useState(null)
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()
  


useEffect(() => {
  console.log("Product ID from URL:", id);  // Debugging line
}, [id]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getAdById(id); // Fetch product by ID
        setProduct(productData);
        setAd(productData);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found!</div>;
  }

 

  
  return (
    <div className="flex flex-col min-h-screen">
        {/* <Navbar /> */}
        <div className="flex-grow" >
        {ad ? <Detail ad={ad} /> : <p>Ad not found!</p>}
        </div>
        <Footer />
  </div>
  );
};

export default ItemDetail;