import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks, deleteBook } from '../store/bookSlice';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { books, status, error } = useSelector((state) => state.books);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 10;

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchBooks());
    }
  }, [status, dispatch]);

  const filteredBooks = books.filter((book) => {
    return (
      (book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (genreFilter ? book.genre === genreFilter : true) &&
      (statusFilter ? book.status === statusFilter : true)
    );
  });

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      dispatch(deleteBook(id));
    }
  };

  const genres = [...new Set(books.map((book) => book.genre))];
  const statuses = ['Available', 'Issued'];

  return (
    <div className="min-h-screen py-8 px-2 sm:px-4">
      <div className="container mx-auto">
        <div className="card mb-8 p-4 sm:p-6 shadow-md rounded-lg bg-white">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
            <div className="flex items-center">
              <svg
                className="w-8 h-8 text-pastelLavender mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Book Management Dashboard
              </h1>
            </div>
            <Link
              to="/add"
              className="btn-soft flex items-center justify-center px-4 py-2 rounded-md bg-indigo-500 text-white hover:bg-indigo-600 transition w-full sm:w-auto"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              Add Book
            </Link>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by title or author"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-soft w-full"
            />
            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              className="input-soft w-full"
            >
              <option value="">All Genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-soft w-full"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Conditional Rendering */}
          {status === 'loading' && <LoadingSpinner />}
          {status === 'failed' && (
            <p className="text-red-500">{error}</p>
          )}
          {status === 'succeeded' && (
            <div>
              {/* Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300 text-sm sm:text-base">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-2 sm:px-4 py-2">Title</th>
                      <th className="border px-2 sm:px-4 py-2">Author</th>
                      <th className="border px-2 sm:px-4 py-2">Genre</th>
                      <th className="border px-2 sm:px-4 py-2">Published</th>
                      <th className="border px-2 sm:px-4 py-2">Status</th>
                      <th className="border px-2 sm:px-4 py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBooks.map((book) => (
                      <tr
                        key={book.id}
                        className="hover:bg-gray-100 transition"
                      >
                        <td className="border px-2 sm:px-4 py-2">
                          {book.title}
                        </td>
                        <td className="border px-2 sm:px-4 py-2">
                          {book.author}
                        </td>
                        <td className="border px-2 sm:px-4 py-2">
                          {book.genre}
                        </td>
                        <td className="border px-2 sm:px-4 py-2">
                          {book.publishedYear}
                        </td>
                        <td className="border px-2 sm:px-4 py-2">
                          {book.status}
                        </td>
                        <td className="border px-2 sm:px-4 py-2 space-x-2">
                          <Link
                            to={`/edit/${book.id}`}
                            className="text-blue-600 hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(book.id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {currentBooks.length === 0 && (
                      <tr>
                        <td
                          colSpan="6"
                          className="text-center p-4 text-gray-500"
                        >
                          No books found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center mt-4 gap-3">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-3 py-1 border rounded disabled:opacity-50 w-full sm:w-auto"
                >
                  Prev
                </button>
                <span className="px-3 py-1 border rounded">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50 w-full sm:w-auto"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
