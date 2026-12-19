import { useState, useEffect } from "react";
import { calculateTimeTogether } from "../utils/date";

export function useRelationshipTimer(startDate) {
  const [timeTogether, setTimeTogether] = useState(() =>
    calculateTimeTogether(startDate)
  );

  useEffect(() => {
    if (!startDate) return;

    // Immediately calculate
    setTimeTogether(calculateTimeTogether(startDate));

    // Update every 1 second
    const interval = setInterval(() => {
      setTimeTogether(calculateTimeTogether(startDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return timeTogether;
}

export default useRelationshipTimer;
