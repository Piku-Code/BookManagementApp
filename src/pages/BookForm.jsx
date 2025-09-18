import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addBook, updateBook, fetchBooks } from '../store/bookSlice';

const BookForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { books, status } = useSelector((state) => state.books);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (id && status === 'idle') {
      dispatch(fetchBooks());
    }
  }, [id, status, dispatch]);

  useEffect(() => {
    if (id && books.length > 0) {
      const book = books.find((b) => b.id === id);
      if (book) {
        setValue('title', book.title);
        setValue('author', book.author);
        setValue('genre', book.genre);
        setValue('publishedYear', book.publishedYear);
        setValue('status', book.status);
      }
    }
  }, [id, books, setValue]);

  const onSubmit = (data) => {
    if (id) {
      dispatch(updateBook({ id, book: data }));
    } else {
      dispatch(addBook(data));
    }
    navigate('/');
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <div className="card">
        <h1 className="text-2xl font-bold mb-6">{id ? 'Edit Book' : 'Add Book'}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block mb-1 flex items-center space-x-2">
              <svg className="w-5 h-5 text-pastelLavender" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4z"/>
              </svg>
              <span>Title</span>
            </label>
            <input
              {...register('title', { required: 'Title is required' })}
              className="input-soft w-full"
            />
            {errors.title && <p className="text-red-500">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block mb-1 flex items-center space-x-2">
              <svg className="w-5 h-5 text-pastelLavender" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a5 5 0 100-10 5 5 0 000 10zM2 18a8 8 0 0116 0H2z"/>
              </svg>
              <span>Author</span>
            </label>
            <input
              {...register('author', { required: 'Author is required' })}
              className="input-soft w-full"
            />
            {errors.author && <p className="text-red-500">{errors.author.message}</p>}
          </div>
          <div>
            <label className="block mb-1 flex items-center space-x-2">
              <svg className="w-5 h-5 text-pastelLavender" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4h12v2H4V4zm0 4h12v2H4V8zm0 4h8v2H4v-2z"/>
              </svg>
              <span>Genre</span>
            </label>
            <input
              {...register('genre', { required: 'Genre is required' })}
              className="input-soft w-full"
            />
            {errors.genre && <p className="text-red-500">{errors.genre.message}</p>}
          </div>
          <div>
            <label className="block mb-1 flex items-center space-x-2">
              <svg className="w-5 h-5 text-pastelLavender" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6 2a1 1 0 00-1 1v14a1 1 0 001 1h8a1 1 0 001-1V3a1 1 0 00-1-1H6z"/>
              </svg>
              <span>Published Year</span>
            </label>
            <input
              type="number"
              {...register('publishedYear', {
                required: 'Published Year is required',
                min: { value: 0, message: 'Year must be positive' },
              })}
              className="input-soft w-full"
            />
            {errors.publishedYear && <p className="text-red-500">{errors.publishedYear.message}</p>}
          </div>
          <div>
            <label className="block mb-1 flex items-center space-x-2">
              <svg className="w-5 h-5 text-pastelLavender" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 9a3 3 0 116 0v1h1a2 2 0 012 2v3H4v-3a2 2 0 012-2h1V9z"/>
              </svg>
              <span>Status</span>
            </label>
            <select
              {...register('status', { required: 'Status is required' })}
              className="input-soft w-full"
            >
              <option value="">Select status</option>
              <option value="Available">Available</option>
              <option value="Issued">Issued</option>
            </select>
            {errors.status && <p className="text-red-500">{errors.status.message}</p>}
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              className="btn-soft"
            >
              {id ? 'Update' : 'Add'} Book
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
