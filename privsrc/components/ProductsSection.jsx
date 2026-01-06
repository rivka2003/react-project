import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";


const ProductsSection = () => {
const [products, setProducts] = useState([]);
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json(); // הפוך את התשובה לאובייקט JS
      setProducts(data); // שמור את המוצרים ב-state
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  fetchProducts();
}, []); 


  return (
    <section className="products">

      {products.map((item) => (
        <ProductCard
        key={item.id} 
        itemName={item.title}
        price={`$${item.price}`}
        img={item.image}
        />
      ))}
    </section>
  );
};


export default ProductsSection;

