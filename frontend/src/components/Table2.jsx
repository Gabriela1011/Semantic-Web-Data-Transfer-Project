import Table from "./Table";

export default function Table2 ({ data }) {
    
    const allData = data.flatMap((restaurant) =>{
       if(restaurant.reviews && restaurant.reviews.length > 0) {
            return restaurant.reviews.map((review) => ({
                    name: restaurant.name,
                    cuisine: restaurant.cuisine,
                    locality: restaurant.locality,
                    rating: restaurant.rating,
                    author: review.author,
                    review: review.review,
                    reviewRating: review.reviewRating,
            }))
       }  
    });

    return(<Table data={allData} />);
}