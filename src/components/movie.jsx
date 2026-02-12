const Movie = ({ title, year, imageUrl }) => {
  return (
    <div className="movie">
      <img src={imageUrl} alt={title} />
      <h2>{title}</h2>
      <p>({year})</p>
    </div>
  );
};

export default Movie;
