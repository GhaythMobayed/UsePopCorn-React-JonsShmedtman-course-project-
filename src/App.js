import NavBar from "./components/layout/NavBar";
import Search from "./components/ui/Search";
import NumResults from "./components/ui/NumResults";
import Main from "./components/layout/Main";
import Box from "./components/layout/Box";
import MoviesList from "./components/movies/MoviesList";
import MovieDetails from "./components/movies/MovieDetails";
import Summary from "./components/ui/Summary";
import WatchedList from "./components/movies/WatchedList";
import Loader from "./components/ui/Loader";
import ErrorMessage from "./components/ui/ErrorMessage";
import { useMovies } from "./hooks/useMovies";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import { useState } from "react";

export default function App() {
  const [watched, setWatched] = useLocalStorageState([], "watchedList");

  const [query, setQuery] = useState("conan");
  const [selectedId, setSelectedId] = useState(null);

  //of  .12.13
  const { movies, loading, error } = useMovies(query);

  function handleAddWatchedMovie(movie) {
    setWatched((watchedMovies) => [...watchedMovies, movie]);
    // localStorage.setItem("watchedList", JSON.stringify([...watched, movie]));
  }
  function handleRemoveMovie(id) {
    const list = watched.filter((i) => i.imdbID !== id);
    setWatched(list);
    // localStorage.removeItem("watchedList");
    // localStorage.setItem("watchedList", JSON.stringify([...list]));
  }
  function handleSelecteMovie(id) {
    setSelectedId((selectedId) => (id === selectedId ? null : id));
  }
  function handleCloseMovieDetails() {
    setSelectedId(null);
  }

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
      </NavBar>

      <Main>
        <Box>
          {/* {isLoading ? <Loader /> : <MovieList movies={movies} />} */}
          {loading && <Loader />}
          {!loading && !error && (
            <MoviesList movies={movies} onSelectMovie={handleSelecteMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              movieID={selectedId}
              handleCloseMovieDetails={handleCloseMovieDetails}
              onAddWatchedMovie={handleAddWatchedMovie}
              watched={watched}
            />
          ) : (
            <>
              <Summary watched={watched} />
              <WatchedList watched={watched} onRemove={handleRemoveMovie} />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
