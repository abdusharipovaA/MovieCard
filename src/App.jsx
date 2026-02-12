import { useState } from "react";
import Movie from "./components/movie";
import "./App.css";

const movieData = [
  {
    id: 1,
    title: "Cosmopolis",
    year: "1985",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/89885e865aced0319d9475fbc96233bb9f33fb9254e11f043808a43a565655a9._V_SX300_.jpg",
  },
  {
    id: 2,
    title: "Shershaah",
    year: "2020",
    imageUrl: "https://m.media-amazon.com/images/I/91Q5dCjc2KL._AC_SY679_.jpg",
  },
  {
    id: 3,
    title: "Piku",
    year: "2005",
    imageUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/12932915-531c-4472-b77d-7edcd52cf692/300x450",
  },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredMovies = movieData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header className="header">
        <h1>Movies Search Engine</h1>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Write.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="movies-container">
        {filteredMovies.map((movie) => (
          <Movie
            key={movie.id}
            title={movie.title}
            year={movie.year}
            imageUrl={movie.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
