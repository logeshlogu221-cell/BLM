import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", genre: "", year: "" });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/api/books/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/api/books", form);
    }
    setForm({ title: "", author: "", genre: "", year: "" });
    fetchBooks();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/books/${id}`);
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditingId(book._id);
  };

  const handleSearch = async () => {
    if (search.trim() === "") return fetchBooks();
    const res = await axios.get(`http://localhost:5000/api/books/search/${search}`);
    setBooks(res.data);
  };

  return (
    <div style={{ margin: "40px" }}>
      <h1>📚 Book Library App</h1>

      {/* Add / Update Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input placeholder="Genre" value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} />
        <input placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>

      {/* Search */}
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Search by Title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Book List */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th><th>Author</th><th>Genre</th><th>Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.year}</td>
              <td>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
