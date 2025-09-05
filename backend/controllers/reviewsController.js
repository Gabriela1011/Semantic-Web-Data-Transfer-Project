const { v4: uuidv4 } = require("uuid");
require("dotenv").config();

const addReview = async (req, res) => {
    try {
        const { author, review, reviewRating, restaurant_id } = req.body;
        const reviewId = uuidv4();

        const reviewQuery = `
            mutation {
                createReview(
                    id: "${reviewId}",
                    author: "${author}",
                    review: "${review}",
                    reviewRating: "${reviewRating}",
                    restaurant_id: "${restaurant_id}"
                ) {
                    id
                    author
                    review
                    reviewRating
                    restaurant_id
                }
            }
        `;

        const response = await fetch("http://localhost:3000/graphql", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query: reviewQuery })
        });

        const result = await response.json();
        console.log("Recenzie inserată:", result);
        res.status(200).json(result.data.createReview);
        
    } catch (error) {
        console.error("Eroare la inserarea recenziei:", error);
        res.status(500).json({ message: "Eroare la inserarea recenziei." });
    }
};

module.exports = { addReview };
