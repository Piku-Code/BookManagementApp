# Book Management App

This is a React-based Book Management application built with Vite and Tailwind CSS. It provides a user-friendly interface to manage books with features like adding, editing, deleting, and filtering books.

## Features

- View a list of books with pagination
- Search and filter books by title, author, genre, and status
- Add new books and edit existing ones
- Loading spinner with gradient animation

## Technologies Used

- React
- Redux Toolkit
- React Router
- React Hook Form
- Tailwind CSS
- Vite

## Getting Started

Follow these steps to run the project locally:

### Prerequisites

- Node.js (version 14 or above)
- npm (comes with Node.js)

### Installation

1. Clone the repository or download the source code.

2. Navigate to the project directory:

```bash
cd book-management-dashboard
```

3. Install the dependencies:

```bash
npm install
```

### Running the Application

Start the development server with:

```bash
npm run dev
```

This will start the app locally. Open your browser and go to the URL shown in the terminal (usually `http://localhost:5173`).

### Starting the Mock Server

To start the JSON server for the mock database:

```bash
npm run json-server
```

This will start the server on `http://localhost:3001`.

### Building for Production

To build the app for production, run:

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

- `src/` - Source code including components, pages, store, and styles
- `public/` - Static assets
- `tailwind.config.js` - Tailwind CSS configuration
- `vite.config.js` - Vite configuration

## Customization

- Tailwind CSS custom colors and animations are defined in `tailwind.config.js`.
- Global styles and fonts are in `src/index.css`.

## Notes

- The app uses a local JSON file (`db.json`) as a mock database.
- The UI has been enhanced with soft pastel colors, gradients, shadows, and animations for a modern look.


