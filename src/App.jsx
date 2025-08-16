// src/App.jsx
import React from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5086cd44-a94b-4495-989d-1e853ed9262b/NIKE+GATO.png",
      name: "Nike GATO",
      price: 6000,
      description: "Lifestyle",
    },
    {
      id: 2,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/158136db-6a4c-48c2-adb5-30b688c038fa/NIKE+ZOOM+VOMERO+5+SE.png",
      name: "Nike ZOOM VOMERO 5 SE",
      price: 6310,
      description: "Lifestyle",
    },
    {
      id: 3,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/67795617-54a8-421a-bf0b-1726c4ec32ef/NIKE+COURT+VISION+LO.png",
      name: "Nike COURT VISION LO",
      price: 4500,
      description: "Lifestyle",
    },
    {
      id: 4,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2d00d4b2-aa68-46dd-ab17-ee57016944db/KILLSHOT+2.png",
      name: "Nike KillShot",
      price: 5000,
      description: "Lifestyle",
    },
    {
      id: 5,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png ",
      name: "Nike Air Force 1 '07",
      price: 900,
      description: "Lifestyle",
    },
    {
      id: 6,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e95ae10b-c338-4582-bda5-c932b7a31f89/NIKE+REACTX+REJUVEN8.png",
      name: "Nike ReactX Rejuven8",
      price: 237,
      description: "Lifestyle",
    },
    {
      id: 7,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1eea62c-2891-4623-a9bd-410c4be02f24/NIKE+CALM+SLIDE+-+REALTREE.png",
      name: "Nike Calm Slide",
      price: 3000,
      description: "TSINELAS NGA MAHAL",
    },
    {
      id: 8,
      image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/7a2cd8e4-6615-448e-86ac-a219a73a0838/NIKE+REACTX+REJUVEN8+SLIDE.png",
      name: "Nike REACTX REJUVEN8 SLIDE",
      price: 950,
      description: "Slides",
    },
  ];

  return (
    <div className="app">
      <h1 className="title">EGUL SHOP</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;