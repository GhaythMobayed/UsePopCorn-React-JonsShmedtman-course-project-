
import { useEffect, useState } from "react";
const KEY = "73856b23";

export function useMovies(query) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);
  useEffect(
    function () {
      const controller = new AbortController();

      //fetching the movies
      async function getMovies() {
        try {
          setLoading(true);
          setError("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal },
          );
          if (!res.ok)
            throw new Error("Something went wrong with fetching movies");

          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie not found");
          setMovies(data.Search);
          setError("");
        } catch (err) {
          console.error(err);
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setLoading(false);
        }
      }
      // reset the movies and the error if the search word is shorter than 3 charachters
      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }
      //if the search word is containing 3 or more charachters fetch the movies
      getMovies();
      return function () {
        controller.abort();
      };
    },
    [query],
  );

  return { movies, loading, error };
}
