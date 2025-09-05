import { useState, useEffect } from "react";
import React from "react";

export default function Button1RDF({ setTable1Data }) {
  
  const handleClick1 = async () => {
 
    
    try {
      const response = await fetch("http://localhost:5000/api/interogarea1");
      const data = await response.json();
      const results = data.results.bindings.map((item) => ({
        name: item.restaurantName.value,
        cuisine: item.cuisine.value,
        locality: item.locality.value,
        rating: item.ratingValue.value,
        author: item.reviewAuthor.value,
        review: item.reviewBody.value,
        reviewRating: item.reviewRating.value,
      }));
      setTable1Data(results);
    } catch (error) {
      console.error("Eroare la preluarea datelor:", error);
    }
  };

  return (
    <button onClick={handleClick1} >Buton 1 (aducere date din RDF4J) </button>
  );
}
