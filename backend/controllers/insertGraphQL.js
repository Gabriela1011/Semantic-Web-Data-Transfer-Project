const { response } = require("express");
const { v4: uuidv4 } = require("uuid");
require("dotenv").config();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const insertGraphQL = async (req, res) => {
    try {
        const data = req.body;
        console.log("Date primite de la backend:", data);
        
        const insertedRestaurants = [];

        for (const restaurant of data) {
            const restaurantId = restaurant.id || uuidv4();

            const restaurantQuery = `
                mutation {
                    createRestaurant(
                        id: "${restaurantId}",
                        name: "${restaurant.name}",
                        cuisine: "${restaurant.cuisine}",
                        locality: "${restaurant.locality}",
                        rating: "${restaurant.rating}"
                    ) {
                        id
                        name
                        cuisine
                        locality
                        rating    
                    }
                }
            `;
            
            const restaurantResponse = await fetch("http://localhost:3000/graphql", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ query: restaurantQuery })
            });

            const restaurantResult = await restaurantResponse.json();
            const graphqlRestaurantId = restaurantResult.data.createRestaurant.id;
            insertedRestaurants.push({
                id: graphqlRestaurantId,
                name: restaurant.name,
                locality: restaurant.locality,
                cuisine: restaurant.cuisine
            });

            if (restaurant.reviews && restaurant.reviews.length > 0) {
                for (const review of restaurant.reviews) {
                    const reviewId = review.id || uuidv4();

                    const reviewQuery = `
                        mutation {
                            createReview(
                                id: "${reviewId}",
                                author: "${review.author}",
                                review: "${review.review}",
                                reviewRating: "${review.reviewRating}",
                                restaurant_id: "${graphqlRestaurantId}"
                            ) {
                                id
                                author
                                review
                                reviewRating
                                restaurant_id    
                            }
                        }
                    `;

                    const reviewResponse = await fetch("http://localhost:3000/graphql", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({ query: reviewQuery })
                    });

                    await sleep(200);
                }
            }

            await sleep(100);
        }

        res.status(200).json(insertedRestaurants);
        
    } catch (error) {
        console.error("Eroare la trimiterea datelor:", error);
        res.status(500).json({ message: "Eroare la trimiterea datelor. Verifică serverul." });
    }
};


module.exports = { insertGraphQL }