import { useEffect, useState } from "react";
import api from "../api/axios";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);

  return (
    <div>
      <h2>📚 Danh sách sách</h2>
      <ul>
        {books.map((b) => (
          <li key={b._id}>
            <strong>{b.title}</strong> - {b.author}
          </li>
        ))}
      </ul>
    </div>
  );
}
