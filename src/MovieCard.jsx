import React from 'react';

const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  // Generate star rating based on the rating value
  const starRating = Array(Math.round(rating))
    .fill('⭐')
    .join(''); // Create a string of stars based on the rating

  return (
    <div className="max-w-sm bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Movie poster */}
      <img src={poster} alt={title} className="w-full h-48 object-cover rounded-lg" />

      {/* Movie title */}
      <h2 className="mt-4 text-xl font-semibold text-center text-gray-800">{title}</h2>

      {/* Star rating */}
      <div className="text-center text-yellow-500 mt-2">{starRating}</div>

      {/* Conditional rendering for trending */}
      {isTrending && (
        <div className="mt-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full inline-block">
          🔥 Trending
        </div>
      )}

      {/* Footer JSX element passed as a prop */}
      <div className="mt-4 text-center">
        {footer}
      </div>
    </div>
  );
};

export default MovieCard;
