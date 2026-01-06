import axios from 'axios';

const API_URL = 'http://localhost:3000/books';

export const getBooks = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createBook = async (book) => {
  const res = await axios.post(API_URL, book);
  return res.data;
};

export const updateBook = async (id, book) => {
  const res = await axios.put(`${API_URL}/${id}`, book);
  return res.data;
};

export const deleteBook = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
