import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api
      .get("/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Lỗi tải sách:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center flex items-center justify-center gap-2">
          📚 Danh sách sách
        </h2>

        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book._id}
                className="p-5 bg-indigo-50 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-indigo-100"
              >
                <h3 className="text-lg font-semibold text-indigo-800">
                  {book.title}
                </h3>
                <p className="text-gray-600 mt-2">👤 {book.author}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-lg">
            Không có sách nào trong danh sách.
          </p>
        )}
      </div>
    </div>
  );
}
