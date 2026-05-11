import MovieCard from "./RestuarantCard";
import { moviesData } from "../utils/mockdata.js";
import { useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  const [allMovies] = useState(moviesData);
  const [filteredMovies, setFilteredMovies] = useState(moviesData);
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const applyFilter = (filter) => {
    setActiveFilter(filter);
    setSearchText("");
    if (filter === "all") {
      setFilteredMovies(allMovies);
    } else if (filter === "top_rated") {
      setFilteredMovies(allMovies.filter((m) => m.rating >= 8.5));
    } else if (filter === "by_rating") {
      setFilteredMovies([...allMovies].sort((a, b) => b.rating - a.rating));
    } else if (filter === "by_year") {
      setFilteredMovies([...allMovies].sort((a, b) => b.year - a.year));
    }
  };

  const handleSearch = () => {
    const text = searchText.toLowerCase().trim();
    if (!text) {
      setFilteredMovies(allMovies);
      setActiveFilter("all");
      return;
    }
    const results = allMovies.filter(
      (m) =>
        m.title.toLowerCase().includes(text) ||
        m.genres.some((g) => g.toLowerCase().includes(text))
    );
    setFilteredMovies(results);
    setActiveFilter("all");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return allMovies.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">

      <div className="search-section">
        <div className="search">
          <input
            type="text"
            className="search-box"
            placeholder="Search movies..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => applyFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-btn ${activeFilter === "top_rated" ? "active" : ""}`}
          onClick={() => applyFilter("top_rated")}
        >
          Top Rated
        </button>
        <button
          className={`filter-btn ${activeFilter === "by_rating" ? "active" : ""}`}
          onClick={() => applyFilter("by_rating")}
        >
          Sort by Rating
        </button>
        <button
          className={`filter-btn ${activeFilter === "by_year" ? "active" : ""}`}
          onClick={() => applyFilter("by_year")}
        >
          Newest First
        </button>
      </div>

      <p className="results-count">
        Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? "s" : ""}
      </p>

      {filteredMovies.length === 0 ? (
        <div className="no-results">
          <h2>No results for "{searchText}"</h2>
          <button onClick={() => applyFilter("all")}>Show all movies</button>
        </div>
      ) : (
        <div className="movie-container">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Body;
