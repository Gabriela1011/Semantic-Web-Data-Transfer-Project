import { useState } from "react";

export default function Button4insertGraphQL({ dropdownKeys, data }) {
  const [selectedKey, setSelectedKey] = useState("");
  const [author, setAuthor] = useState("");
  const [review, setReview] = useState("");
  const [reviewRating, setReviewRating] = useState("");


    console.log("Datele de la tabelul 2: ", data);
   
  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
        //inseare in server json2 a datelor din tabelul 2
        const dataResponse = await fetch("http://localhost:5000/api/insertGraphQL", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
        })

         const dataResult = await dataResponse.json();
        console.log("Inserare inițială cu succes:", dataResult);


        const reviewResponse = await fetch("http://localhost:5000/api/addReview", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    author,
                    review,
                    reviewRating,
                    restaurant_id: selectedKey
                })
            });

            const reviewResult = await reviewResponse.json();
            console.log("Recenzie inserată cu succes:", reviewResult);
            alert("Datele și recenzia au fost inserate cu succes!");

            
            setSelectedKey("");
            setAuthor("");
            setReview("");
            setReviewRating("");

    }catch(error) {
        console.error("Eroare la adăugarea recenziei:", error);
        alert("Eroare la adăugarea recenziei!");
    }
  };


  return(
    
    

    <form onSubmit={handleSubmit}>
        <label><b>Selecteaza Restaurant:</b></label>
        <select value={selectedKey} onChange={(e) => setSelectedKey(e.target.value)} required>
            {dropdownKeys.map((restaurant) => (
                <option key={restaurant.id} value={restaurant.id}>
                    {restaurant.name} ({restaurant.locality})
                </option>
            ))}
        </select>

       <div>
         <label>Autor Recenzie:</label>
            <input 
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
            />
       </div>
           
        <div>
            <label>Recenzie:</label>
            <input 
                type="text"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                required
            />
        </div>
            
        <div>
            <label>Rating Recenzie:</label>
            <input 
                type="text"
                value={reviewRating}
                onChange={(e) => setReviewRating(e.target.value)}
                required
            />
        </div>
            
    

        <button type="submit">
            Buton 4(inserare in Server JSON 2)
        </button>
        
    </form>

  );
}
