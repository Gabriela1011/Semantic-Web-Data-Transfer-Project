const { v4: uuidv4 } = require("uuid");

let restaurants = [];
let reviews = [];

const resolvers = {
    hello: () => "Salut din GraphQL!",

    getRestaurants: () => {
        return restaurants;
    },

    getReviews: ({ restaurant_id }) => {
        return reviews.filter(review => review.restaurant_id === restaurant_id);
    },

    createRestaurant: ({ id, name, cuisine, locality, rating }) => {
        const restaurantId = id || uuidv4();
        const restaurant = {
            id: restaurantId,
            name,
            cuisine,
            locality,
            rating,
            reviews: []
        };
        restaurants.push(restaurant);
        console.log("Restaurant creat:", restaurant);
        return restaurant;
    },

    createReview: ({ id, author, review, reviewRating, restaurant_id }) => {
        const reviewId = id || uuidv4();
        const restaurant = restaurants.find(r => r.id === restaurant_id);
        if (!restaurant) {
            throw new Error(`Nu există restaurant cu ID-ul ${restaurant_id}`);
        }

        const newReview = {
            id: reviewId,
            author,
            review,
            reviewRating,
            restaurant_id
        };

        reviews.push(newReview);
        restaurant.reviews.push(newReview);
        console.log("Recenzie creată:", newReview);

        return newReview;
    }
};

module.exports = resolvers;
