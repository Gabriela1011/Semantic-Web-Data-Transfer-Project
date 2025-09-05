import { useState } from "react"

export default function Button2insertJSON({ data }) {
    const [status, setStatus] = useState("");
    console.log("Data in Button2insertJSON:", data);
    
    const handleInsert = async() => {
        try{
            const response = await fetch("http://localhost:5000/api/insertData", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
        
            setStatus("Date introduse cu succes");
        }catch (error) {
            console.error("Eroare la trimiterea datelor: ", error);
            setStatus("Eroare la trimiterea datelor. Verifica serverul.");
        }
    }

    return(
        <div>
            <button onClick={handleInsert}>
                Buton 2 (inserare in Server JSON 1)
            </button>
            {status && <p>{status}</p>}
        </div>
    );
}