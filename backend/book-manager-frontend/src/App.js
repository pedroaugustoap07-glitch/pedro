import { useEffect, useState } from 'react';
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from './services/BookService';

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', year: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookData = {
      title: form.title,
      author: form.author,
      year: Number(form.year),
    };

    if (editId) {
      await updateBook(editId, bookData);
      setEditId(null);
    } else {
      await createBook(bookData);
    }

    setForm({ title: '', author: '', year: '' });
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditId(book.id);
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Gerenciador de Livros</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Título"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="author"
          placeholder="Autor"
          value={form.author}
          onChange={handleChange}
          required
        />
        <input
          name="year"
          type="number"
          placeholder="Ano"
          value={form.year}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {editId ? 'Atualizar' : 'Adicionar'}
        </button>
      </form>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} - {book.author} ({book.year})
            <button onClick={() => handleEdit(book)}>Editar</button>
            <button onClick={() => handleDelete(book.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
