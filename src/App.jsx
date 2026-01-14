import { useEffect, useMemo, useState } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";
const ENDPOINT = "https://ghibliapi.vercel.app/films";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchLive, setSearchLive] = useState("");

  const [searchDraft, setSearchDraft] = useState("");
  const [releaseDate, setreleaseDate] = useState("");
  const [rtScore, setRrScore] = useState(null);
  useEffect(() => {
    const getMovies = async () => {
      const res = await fetch(ENDPOINT);
      const data = await res.json();
      setMovies(data);
    };
    getMovies();
  }, []);
  const onSearchRt = (e) => {
    setRrScore(Number(e.target.value));
  };
  const onSearchChange = (e) => {
    setSearchDraft(e.target.value);
  }; //when the search box is changed we set the change

  const onReleasedateChange = (e) => {
    setreleaseDate(e.target.value);
  };
  const handleSubmitSearch = () => {
    setSearchLive(searchDraft);
    setSearchDraft("");
  };
  const filterdMovies = useMemo(() => {
    if (!releaseDate && !searchLive && !rtScore) return movies;
    return movies.filter((movie) => {
      console.log("Current search" + searchLive);
      console.log("Current RT: " + rtScore);
      console.log("release date:" + releaseDate);
      console.log(movie);

      return (
        (movie.release_date.toLowerCase().includes(releaseDate.toLowerCase()) &&
          movie.title.toLowerCase().includes(searchLive.toLowerCase()) &&
          !rtScore) ||
        movie.rt_score <= Number(rtScore)
      );
    });
  }, [movies, releaseDate, searchLive, rtScore]);

  return (
    <div className="app-container">
      <div className="header-container">
        <h1>Movies List</h1>
        <input
          value={searchDraft}
          onChange={onSearchChange}
          placeholder="Search movie by name"
        />
        <button onClick={handleSubmitSearch}>Submit</button>
        <input
          value={releaseDate}
          onChange={onReleasedateChange}
          placeholder="Search movie by release_date"
        />
        <input
          value={rtScore}
          onChange={onSearchRt}
          placeholder="Search movie by max Score"
          type="number"
        />
      </div>
      <div className="movies-cards-container">
        {filterdMovies.map((movie) => {
          return (
            <MovieCard
              key={movie.title}
              title={movie.title}
              release_date={movie.release_date}
              rt_score={movie.rt_score}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
