import WatchedListItem from "./WatchedListItem";

function WatchedList({ watched ,onRemove}) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedListItem movie={movie} key={movie.imdbID} onRemove={onRemove}/>
      ))}
    </ul>
  );
}

export default WatchedList;
