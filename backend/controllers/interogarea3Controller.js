require("dotenv").config();

const interogarea3 = async(req, res) => {
    try{
        const response = await fetch("http://localhost:4000/restaurants?cuisine=românească&_embed=reviews");
        const data = await response.json();

        const dataFilter = data.filter((restaurant) => restaurant.reviews && restaurant.reviews.length > 0);
        
        res.json(dataFilter);

    }catch (error) {
        console.error("Eroare la citirea datelor: ", error);
        res.status(500).json({ message: "Eroare la citirea datelor" });
    }
}

module.exports = { interogarea3 }