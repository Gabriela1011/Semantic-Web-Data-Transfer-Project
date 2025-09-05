const { response } = require("express");

require("dotenv").config();
const RDF4J_ENDPOINT = process.env.RDF4J_ENDPOINT;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const insertData = async (req, res) => {
    try {
        const data = req.body;
        console.log("Date primite: ", data);

        const restaurantIds = {};

        for (const item of data) {
            if (item.name && item.cuisine && item.locality && item.rating) {
                const response = await fetch("http://localhost:4000/restaurants", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: item.name,
                        cuisine: item.cuisine,
                        locality: item.locality,
                        rating: item.rating
                    })
                });

                if (!response.ok) {
                    throw new Error("Eroare la inserarea recenziei");
                }

                const restaurantData = await response.json();
                restaurantIds[item.name] = restaurantData.id;
                console.log(`Restaurant salvat: ${item.name} cu id ${restaurantData.id}`);

                await sleep(100);
            }
        }
        
        for(const item of data){
            if (item.author && item.review && item.reviewRating && item.name) {
                const restaurantId = restaurantIds[item.name];

                if (!restaurantId) {
                    console.log(`Nu am găsit un ID pentru restaurantul ${item.name}`);
                    continue;
                }

                const response =  await fetch("http://localhost:4000/reviews", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        author: item.author,
                        review: item.review,
                        reviewRating: item.reviewRating,
                        restaurantId: restaurantId
                    })
                });
                
                if (!response.ok) {
                    throw new Error("Eroare la inserarea recenziei");
                }

                console.log(`Recenzie salvată pentru restaurantul ${item.name}`);
                await sleep(100);
            }
        }
            
        
        res.status(201).json({ message: "Datele au fost inserate cu succes!" });
    }catch(error) {
        console.error("Eroare la trimiterea datelor:", error);
        res.status(500).json({ message: "Eroare la trimiterea datelor. Verifică serverul." });
    }
};
module.exports = { insertData };