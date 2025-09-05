export default function Table({ data }) {
    if(data.length === 0) return null;

    
    return(
        <table>
            <thead>
                <tr>
                    <th>Nume Restaurant</th>
                    <th>Tip Bucătărie</th>
                    <th>Localitate</th>
                    <th>Rating</th>
                    <th>Autor Recenzie</th>
                    <th>Recenzie</th>
                    <th>Rating Recenzie</th>
                </tr>
            </thead>
            <tbody>
                {data.map((item, index) => (
                    <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.cuisine}</td>
                        <td>{item.locality}</td>
                        <td>{item.rating}</td>
                        <td>{item.author}</td>
                        <td>{item.review}</td>
                        <td>{item.reviewRating}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
