import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css"; // 👈 import file CSS riêng

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get("https://be-devops.onrender.com/api/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Lỗi tải sách:", err));
  }, []);

  return (
    <div className="home-container">
      <div className="book-wrapper">
        <h1 className="home-title">📚 Thư viện sách</h1>

        {books.length > 0 ? (
          <div className="book-grid">
            {books.map((book) => (
              <div key={book._id} className="book-card">
                <img
                  src={
                    book.cover ||
                    "https://via.placeholder.com/200x280?text=No+Image"
                  }
                  alt={book.title}
                  className="book-image"
                />
                <h2 className="book-title">{book.title}</h2>
                <p className="book-author">👤 {book.author}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-books">Không có sách nào để hiển thị.</p>
        )}
      </div>
    </div>
  );
}
