import React from "react";
import "./MovieCard.css";
const MovieCard = ({ title, release_date, rt_score }) => {
  return (
    <div className="movie-card-container">
      <h2>{title}</h2>
      <h2>{release_date}</h2>//year
      <h2>{rt_score}</h2>//duration
    </div>
  );
};
export default MovieCard;
