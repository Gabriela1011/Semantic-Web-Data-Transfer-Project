require("dotenv").config();

const RDF4J_ENDPOINT = process.env.RDF4J_ENDPOINT;

const interogarea1 = async (req, res) => {
  try {
    const query = `
        PREFIX schema: <http://schema.org/>
        PREFIX : <http://liontegabriela.ro#>

        SELECT ?restaurantName ?cuisine ?locality ?ratingValue ?reviewAuthor ?reviewBody ?reviewRating
        WHERE {
            # Selectăm restaurantele cu rating >= 4.0
            ?restaurant a schema:Restaurant ;
                        schema:name ?restaurantName ;
                        schema:servesCuisine ?cuisine ;
                        schema:address [
                            a schema:PostalAddress ;
                            schema:addressLocality ?locality
                        ] ;
                        schema:starRating [
                            a schema:Rating ;
                            schema:ratingValue ?ratingValue
                        ] .
            
            # Filtrăm doar restaurantele cu rating >= 4.0
            FILTER(?ratingValue >= 4.0)
            
            # Selectăm recenziile doar pentru aceste restaurante
            ?review a schema:Review ;
                    
                    schema:author [
                        a schema:Person ;
                        schema:name ?reviewAuthor
                    ] ;
                    schema:reviewBody ?reviewBody ;
                    schema:reviewRating [
                        a schema:Rating ;
                        schema:ratingValue ?reviewRating
                    ] ;
                    schema:itemReviewed ?restaurant .
        }
        ORDER BY ?restaurantName
        `;

    const response = await fetch(
      `${RDF4J_ENDPOINT}?query=${encodeURIComponent(query)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/sparql-results+json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Eroare la interogarea RDF4J: ", error);
    res.status(500).json({ error: "Eroare la interogarea RDF4J." });
  }
};

module.exports = { interogarea1 };
