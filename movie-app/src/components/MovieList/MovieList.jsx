
import "./MovieList.css";
//import fire from "../../assets/fire.png";
import MovieCard from "./MovieCard";
import { useEffect, useState, useMemo } from "react";

const MovieList = ({type,title,emoji}) => {
  const [allMovies, setAllMovies] = useState([]);
  const [activeFilter, setActiveFilter] = useState(0);
  const [sort, setSort] = useState({
    by: "default",
    order: "asc",
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYmU2NTFlOGY0NzJjYzdmNjFhYzA3NTIzMjIzYzc4YSIsIm5iZiI6MTc3OTIxMDI1MC43NCwic3ViIjoiNmEwYzk4MGE1NzMzNDY4ZjRhYTJhN2U1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.MnhMz2nGTMDXpJoL2xxEG9X5JNWzrEsJeF-7YS0kQbU",
          },
        };
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${type}`,
          options
        );
        const data = await response.json();
        setAllMovies(data.results);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };
    fetchMovies();
  }, [type]);

  const movies = useMemo(() => {
    let result =
      activeFilter === 0
        ? [...allMovies]
        : allMovies.filter((movie) => movie.vote_average >= activeFilter);

    if (sort.by !== "default") {
      result.sort((a, b) => {
        let valA = a[sort.by];
        let valB = b[sort.by];

        if (sort.by === "release_date") {
          valA = new Date(valA);
          valB = new Date(valB);
        }

        if (sort.order === "asc") return valA > valB ? 1 : -1;
        else return valA < valB ? 1 : -1;
      });
    }

    return result;
  }, [allMovies, activeFilter, sort]);

  const handleFilter = (rate) => {
    setActiveFilter(rate);
  };

  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <section className="movie_list" id={type}>
        <header className="movie_list_header">
          <h2 className="movie_list_heading">
            {title}{" "}
            <img src={emoji}  alt={title}className="navbar_imoji" />
          </h2>

          <div className="movie_list_fs">
            <ul className="movie_filter">
              <li
                className={`movie_filter_item ${activeFilter === 0 ? "active" : ""}`}
                onClick={() => handleFilter(0)}
              >
                All
              </li>
              <li
                className={`movie_filter_item ${activeFilter === 8 ? "active" : ""}`}
                onClick={() => handleFilter(8)}
              >
                8+ star
              </li>
              <li
                className={`movie_filter_item ${activeFilter === 7 ? "active" : ""}`}
                onClick={() => handleFilter(7)}
              >
                7+ star
              </li>
              <li
                className={`movie_filter_item ${activeFilter === 6 ? "active" : ""}`}
                onClick={() => handleFilter(6)}
              >
                6+ star
              </li>
            </ul>

            <select
              name="by"
              className="movie_sorting"
              onChange={handleSort}
              value={sort.by}
            >
              <option value="default">sort by</option>
              <option value="release_date">date</option>
              <option value="vote_average">rating</option>
            </select>

            <select
              name="order"
              className="movie_sorting"
              onChange={handleSort}
              value={sort.order}
            >
              <option value="asc">ascending</option>
              <option value="desc">descending</option>
            </select>
          </div>
        </header>
      </section>

      <div className="movie_cards">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
