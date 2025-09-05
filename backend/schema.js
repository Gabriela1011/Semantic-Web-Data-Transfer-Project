const { buildSchema } = require("graphql");

const schema = buildSchema(`
    type Restaurant {
        id: ID!
        name: String!
        cuisine: String!
        locality: String!
        rating: String!
        reviews: [Review!]!
    }

    type Review {
        id: ID!
        author: String!
        review: String!
        reviewRating: String!
        restaurant_id: ID!
    }

    type Query {
        hello: String
        getRestaurants: [Restaurant!]!
        getReviews(restaurant_id: ID!): [Review!]!
    }

    type Mutation {
        createRestaurant(id: ID!, name: String!, cuisine: String!, locality: String!, rating: String!): Restaurant!
        createReview(id: ID!, author: String!, review: String!, reviewRating: String!, restaurant_id: ID!): Review!
    }
`);

module.exports = schema;
