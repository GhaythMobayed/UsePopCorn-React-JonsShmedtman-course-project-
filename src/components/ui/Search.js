import { useEffect, useRef } from "react";
import { useKey } from "../../hooks/useKey";

function Search({ query, setQuery }) {
  const inputEL = useRef(null);
  console.log(inputEL.current);

  useKey("Enter", () => {
    if (document.activeElement === inputEL.current) {
      return;
    }
    inputEL.current.focus();
    setQuery("");
  });
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputEL}
    />
  );
}

export default Search;
