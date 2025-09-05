import { useState } from "react";

export default function Button3interogareJSON({
  setTabel2Data,
  setDropdownKeys,
}) {
  const fetchJson = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/interogarea3");
      const data = await response.json();
      console.log("Data buton 3", data);
      
      setTabel2Data(data);


      const allData = data.flatMap((restaurant) =>
        restaurant.reviews.map((review) => ({
          id: restaurant.id,
          name: restaurant.name,
          cuisine: restaurant.cuisine,
          locality: restaurant.locality,
          rating: restaurant.rating,
          author: review.author,
          review: review.review,
          reviewRating: review.reviewRating,
        }))
      );

      console.log(allData);

      const uniqueRestaurants = [];
      const uniqueRestaurantIds = new Set();

      allData.forEach((restaurant) => {
        if (!uniqueRestaurantIds.has(restaurant.id)) {
          uniqueRestaurantIds.add(restaurant.id);
          uniqueRestaurants.push({
            id: restaurant.id,
            name: restaurant.name,
            locality: restaurant.locality,
            cuisine: restaurant.cuisine,
          });
        }
      });

  
      setDropdownKeys(uniqueRestaurants);
      console.log("keyssss din foreach", uniqueRestaurants);

    } catch (error) {
      console.error("Eroare la preluarea datelor: ", error);
    }
  };

  return (
    <button onClick={fetchJson}>
      Buton 3 (aducere date interogate din Server JSON 1)
    </button>
  );
}
