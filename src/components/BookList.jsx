import React, { useEffect, useState } from "react";
import LoadSpinner from "./LoadSpinner";

function BookList() {
  const [books, setbooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5031/api/Book") 
      .then(response => {
        if (!response.ok) {
          throw new Error("HTTP error " + response.status);
        }
        return response.json();
      })
      .then(data => setbooks(data))
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadSpinner />;

  return (
    <div style={{ margin: "40px" }}>
      <h2>Reading data with Fetch</h2>
      <table border="1" cellPadding="10" width="80%">
        <thead>
          <tr style={{ backgroundColor: "Blue" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
          </tr>
        </thead>

        <tbody>
          {books.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;
