import React from 'react';
import MovieCard from './MovieCard';

const MovieList = () => {
  // Sample list of movies
  const movies = [
    {
      title: 'The Dark Knight',
      rating: 4.5,
      isTrending: true,
      poster: 'https://upload.wikimedia.org/wikipedia/en/8/83/Dark_Knight.jpg',
    },
    {
      title: 'Inception',
      rating: 4.8,
      isTrending: false,
      poster: 'https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg',
    },
    {
      title: 'Spider-Man: No Way Home',
      rating: 4.7,
      isTrending: true,
      poster: 'https://upload.wikimedia.org/wikipedia/en/6/6f/Spider-Man_No_Way_Home_poster.jpg',
    },
    {
      title: 'The Matrix',
      rating: 4.6,
      isTrending: false,
      poster: 'https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg',
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          rating={movie.rating}
          isTrending={movie.isTrending}
          poster={movie.poster}
          footer={<button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Watch Now</button>}
        />
      ))}
    </div>
  );
};

export default MovieList;
