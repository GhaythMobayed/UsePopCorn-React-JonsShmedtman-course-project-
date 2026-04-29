import { useEffect, useRef, useState } from "react";
import StarRating from "../ui/StarRating";
import { KEY } from "../../utils/helpers";
import Loader from "../ui/Loader";
import ErrorMessage from "../ui/ErrorMessage";
import { useKey } from "../../hooks/useKey";

function MovieDetails({
  movieID,
  handleCloseMovieDetails,
  onAddWatchedMovie,
  watched,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [Error, setError] = useState("");
  const [movieDetails, setMovieDetails] = useState({});
  const [userRating, setUserRating] = useState();

  const isWatched = watched.map((item) => item.imdbID).includes(movieID);
  const ratingDecisionRef = useRef(0);
  let counter = 0;
  useEffect(() => {
    if (userRating) ratingDecisionRef.current++;
    if (userRating) counter++;
  }, [userRating, counter]);

  // make the variables of the data of movie details to make it easier to work with
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movieDetails;

  // add to watched
  function handleAddToWatchedList() {
    const movie = {
      title,
      poster,
      year,
      imdbID: movieID,
      runtime: Number(runtime.split(" ").at(0)),
      imdbRating: +imdbRating,
      userRating,
      ratingDecision: ratingDecisionRef.current,
      counter,
      // watch the result using the devtools of the react , you should see the ratingDecision correctly while the  counter should stay 1
    };
    onAddWatchedMovie(movie);
    handleCloseMovieDetails();
  }

  // // go back when press esc
  // useEffect(function () {
  //   function callBack(e) {
  //     if (e.code === "Escape") {
  //       console.log("esc");
  //       handleCloseMovieDetails();
  //     }
  //   }
  //   document.addEventListener("keydown", callBack);

  //   return function () {
  //     document.removeEventListener("keydown", callBack);
  //   };
  // }, []);
  //this is code of .14.13
  useKey("Escape", handleCloseMovieDetails);

  // get the details of the movie
  useEffect(
    function () {
      async function getMovieDetails() {
        try {
          setIsLoading(true);
          setError("");
          let res = await fetch(
            `http://www.omdbapi.com/?i=${movieID}&apikey=${KEY}`,
          );
          if (!res.ok) throw new Error("somthing went wrong!");
          const data = await res.json();
          if (data.Response === "False") throw new Error("no details found !");
          setMovieDetails(data);
        } catch (error) {
          console.error(error.message);
          setError(error.message);
        } finally {
          setIsLoading(false);
        }
      }
      getMovieDetails();
    },
    [movieID],
  );

  //change the title depend on the current movie
  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie:${title}`;
      return () => {
        document.title = "usePopCorn";
      };
    },
    [title],
  );

  const [test, settest] = useState(imdbRating > 8);
  const test2 = imdbRating > 8;
  console.log(test, test2);
  //if i want to make component to rerender when the var change ==> React State
  //if i want to make the variable to change  when the component rerender ==> Derived State , Simple variable

  return (
    <div>
      {isLoading && <Loader />}
      {!isLoading && !Error && (
        <div className="details">
          <header>
            <button
              className="btn-back"
              onClick={() => handleCloseMovieDetails()}
            >
              &larr;
            </button>
            <img src={poster} alt={`poster of ${title} movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>🌟</span>
                {imdbRating} IMDB Rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    size={24}
                    maxRating={10}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button
                      className={"btn-add"}
                      onClick={() => {
                        handleAddToWatchedList();
                      }}
                    >
                      + Add To List
                    </button>
                  )}
                </>
              ) : (
                <p>it is already added to the watched list</p>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by: {director}</p>
          </section>
        </div>
      )}
      {Error && <ErrorMessage message={Error} />}
    </div>
  );
}

export default MovieDetails;
