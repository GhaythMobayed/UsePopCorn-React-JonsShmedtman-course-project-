
import { useEffect, useState } from "react";

export function useLocalStorageState(initialValue, key) {
  const [val, setVal] = useState(() => {
    const storedVal = localStorage.getItem(key);
    return JSON.parse(storedVal || initialValue);
  });
  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(val));
    },
    [val, key],
  );

  return [val, setVal];
}
