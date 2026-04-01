import React, { useEffect, useState } from "react";

function CountdownTimer({ expiresAt }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const difference = new Date(expiresAt) - new Date();

      if (difference <= 0) {
        setTimeLeft("Expired");
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <p
      style={{
        marginTop: "10px",
        fontWeight: "bold",
        color: timeLeft === "Expired" ? "red" : "#ff8800"
      }}
    >
      ⏳ {timeLeft}
    </p>
  );
}

export default CountdownTimer;